import Fastify from 'fastify';
import { setupRoutes } from './api/routes';
import { setupMiddlewares } from './api/middlewares';
const app = Fastify({ logger: false });

const start = async () => {
    try {
        setupMiddlewares(app);
        await setupRoutes(app);
        
        await app.listen({ port: 3000, host: '0.0.0.0' });
        console.log('fastify server running on port 3000');
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

start();