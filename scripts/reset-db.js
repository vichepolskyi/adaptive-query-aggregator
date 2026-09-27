import { Client } from 'pg';

const dbConfig = {
    user: 'user',
    host: '127.0.0.1',
    database: 'thesis_db',
    password: 'password',
    port: 5432
};

async function resetDb() {
    const client = new Client(dbConfig);
    try {
        await client.connect();
        console.log('Resetting logs table for clean benchmarks...');

        await client.query('TRUNCATE TABLE logs RESTART IDENTITY CASCADE;');
        
        console.log('Database reset complete.');
    } catch (err) {
        console.error('Error resetting database:', err);
    } finally {
        await client.end();
    }
}

resetDb();