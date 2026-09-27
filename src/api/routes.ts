import DataLoader from 'dataloader';
import { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';
import { AdaptiveAggregator } from '../core/AdaptiveAggregator';
import { directPool, bouncerPool } from '../infrastructure/database';

interface TargetParam {
    target: 'direct' | 'dataloader' | 'bouncer' | 'adaptive';
    id: string;
}

interface UserRow { id: number; username: string; created_at: string; error?: string; }
interface PaymentRow { id: number; payments: any[]; error?: string; }
interface StatsRow { id: number; tx_count: string; total_spent: string; error?: string; }
interface LogRow { status: string; error?: string; }

const SQL_QUERIES = {
    user: {
        single: 'SELECT * FROM users WHERE id = $1',
        batch:  'SELECT users.* FROM unnest($1::int[]) as batch(id) JOIN users ON users.id = batch.id'
    },
    payments: {
        single: 'SELECT u.id, COALESCE(json_agg(p.*) FILTER (WHERE p.id IS NOT NULL), \'[]\') as payments FROM users u LEFT JOIN payments p ON u.id = p.user_id WHERE u.id = $1 GROUP BY u.id',
        batch:  'SELECT batch.id, COALESCE(json_agg(p.*) FILTER (WHERE p.id IS NOT NULL), \'[]\') as payments FROM unnest($1::int[]) as batch(id) LEFT JOIN payments p ON batch.id = p.user_id GROUP BY batch.id'
    },
    stats: {
        single: 'SELECT $1::int as id, COUNT(p.id) as tx_count, COALESCE(SUM(p.amount), 0) as total_spent FROM payments p WHERE p.user_id = $1',
        batch:  'SELECT batch.id, COUNT(p.id) as tx_count, COALESCE(SUM(p.amount), 0) as total_spent FROM unnest($1::int[]) as batch(id) LEFT JOIN payments p ON batch.id = p.user_id GROUP BY batch.id'
    },
    logs: {
        single: `INSERT INTO logs (user_id, action_type) VALUES ($1, 'login')`,
        batch:  `INSERT INTO logs (user_id, action_type) SELECT unnest($1::int[]), 'login'`
    }
};

const schemas = {
    user: {
        response: {
            200: {
                type: 'object',
                properties: {
                    id: { type: 'number' },
                    username: { type: 'string' },
                    created_at: { type: 'string' },
                    error: { type: 'string' }
                }
            }
        }
    },
    payments: {
        response: {
            200: {
                type: 'object',
                properties: {
                    id: { type: 'number' },
                    payments: {
                        type: 'array',
                        items: {
                            type: 'object',
                            properties: {
                                id: { type: 'number' },
                                user_id: { type: 'number' },
                                amount: { type: 'string' },
                                status: { type: 'string' },
                                created_at: { type: 'string' }
                            }
                        }
                    },
                    error: { type: 'string' }
                }
            }
        }
    },
    stats: {
        response: {
            200: {
                type: 'object',
                properties: {
                    id: { type: 'number' },
                    tx_count: { type: 'string' },
                    total_spent: { type: 'string' },
                    error: { type: 'string' }
                }
            }
        }
    },
    logs: {
        response: {
            200: {
                type: 'object',
                properties: {
                    status: { type: 'string' },
                    error: { type: 'string' }
                }
            }
        }
    }
};

export async function setupRoutes(app: FastifyInstance) {
    const adaptive = {
        user: new AdaptiveAggregator<UserRow>(async (ids) => {
            const { rows } = await directPool.query(SQL_QUERIES.user.batch, [ids]);
            return new Map(rows.map(r => [r.id, r as UserRow]));
        }, { peakRpsThreshold: 10000 }),
        
        payments: new AdaptiveAggregator<PaymentRow>(async (ids) => {
            const { rows } = await directPool.query(SQL_QUERIES.payments.batch, [ids]);
            return new Map(rows.map(r => [r.id, r as PaymentRow]));
        }, { maxBatchSize: 200, peakRpsThreshold: 5000 }),
        
        stats: new AdaptiveAggregator<StatsRow>(async (ids) => {
            const { rows } = await directPool.query(SQL_QUERIES.stats.batch, [ids]);
            return new Map(rows.map(r => [r.id, { ...r, total_spent: r.total_spent.toString() } as StatsRow]));
        }, { maxBatchSize: 500, peakRpsThreshold: 10000 }),
        
        logs: new AdaptiveAggregator<LogRow>(async (ids) => {
            await directPool.query(SQL_QUERIES.logs.batch, [ids]);
            const map = new Map<number, LogRow>();
            for (const id of ids) {
                map.set(id, { status: 'success' });
            }
            return map;
        }, { deduplicateReads: false, maxBatchSize: 5000, peakRpsThreshold: 20000 })
    };

    const dataloaders = {
        user: new DataLoader<number, UserRow | { error: string }>(async (ids) => {
            const { rows } = await directPool.query(SQL_QUERIES.user.batch, [ids as number[]]);
            const map = new Map(rows.map(r => [r.id, r as UserRow]));
            return ids.map(id => map.get(id) || { error: 'Not found' });
        }, { maxBatchSize: 1000, cache: false }),
        
        payments: new DataLoader<number, PaymentRow | { error: string }>(async (ids) => {
            const { rows } = await directPool.query(SQL_QUERIES.payments.batch, [ids as number[]]);
            const map = new Map(rows.map(r => [r.id, r as PaymentRow]));
            return ids.map(id => map.get(id) || { error: 'Not found' });
        }, { maxBatchSize: 200, cache: false }),
        
        stats: new DataLoader<number, StatsRow | { error: string }>(async (ids) => {
            const { rows } = await directPool.query(SQL_QUERIES.stats.batch, [ids as number[]]);
            const map = new Map(rows.map(r => [r.id, { ...r, total_spent: r.total_spent.toString() } as StatsRow]));
            return ids.map(id => map.get(id) || { error: 'Not found' });
        }, { maxBatchSize: 500, cache: false })
    };

    const handleError = (req: FastifyRequest, reply: FastifyReply, error: unknown) => {
        console.error(`[Route Error] ${req.url}:`, error);
        reply.status(500).send({
            error: 'Internal Server Error',
            message: error instanceof Error ? error.message : 'Unknown database error'
        });
    };

    const getPool = (target: string) => target === 'bouncer' ? bouncerPool : directPool;

    app.get<{ Params: TargetParam }>('/api/:target/user/:id', { schema: schemas.user }, async (req, reply) => {
        try {
            const { target, id } = req.params;
            const parsedId = parseInt(id, 10);

            if (target === 'adaptive') return await adaptive.user.fetch(parsedId);
            if (target === 'dataloader') return await dataloaders.user.load(parsedId);

            const { rows } = await getPool(target).query(SQL_QUERIES.user.single, [parsedId]);
            return rows[0] || { error: 'Not found' };
        } catch (error) {
            handleError(req, reply, error);
        }
    });

    app.get<{ Params: TargetParam }>('/api/:target/payments/:id', { schema: schemas.payments }, async (req, reply) => {
        try {
            const { target, id } = req.params;
            const parsedId = parseInt(id, 10);

            if (target === 'adaptive') return await adaptive.payments.fetch(parsedId);
            if (target === 'dataloader') return await dataloaders.payments.load(parsedId);

            const { rows } = await getPool(target).query(SQL_QUERIES.payments.single, [parsedId]);
            return rows[0] || { error: 'Not found' };
        } catch (error) {
            handleError(req, reply, error);
        }
    });

    app.get<{ Params: TargetParam }>('/api/:target/stats/:id', { schema: schemas.stats }, async (req, reply) => {
        try {
            const { target, id } = req.params;
            const parsedId = parseInt(id, 10);

            if (target === 'adaptive') return await adaptive.stats.fetch(parsedId);
            if (target === 'dataloader') return await dataloaders.stats.load(parsedId);

            const { rows } = await getPool(target).query(SQL_QUERIES.stats.single, [parsedId]);
            return rows[0] ? { ...rows[0], total_spent: rows[0].total_spent.toString() } : { error: 'Not found' };
        } catch (error) {
            handleError(req, reply, error);
        }
    });

    app.get<{ Params: TargetParam }>('/api/:target/logs/:id', { schema: schemas.logs }, async (req, reply) => {
        try {
            const { target, id } = req.params;
            const parsedId = parseInt(id, 10);

            if (target === 'adaptive') return await adaptive.logs.fetch(parsedId);
            if (target === 'dataloader') return { error: 'dataloader not optimized for inserts' };

            await getPool(target).query(SQL_QUERIES.logs.single, [parsedId]);
            return { status: 'success' };
        } catch (error) {
            handleError(req, reply, error);
        }
    });
}