import { FastifyInstance, FastifyError } from 'fastify';

export function setupMiddlewares(app: FastifyInstance) {
    app.setErrorHandler((error: FastifyError, request, reply) => {
        reply.status(500).send({
            statusCode: 500,
            error: 'Internal Server Error',
            message: 'An unexpected error occurred.'
        });
    });
}