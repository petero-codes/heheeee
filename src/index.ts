import fastify from 'fastify';
import cors from '@fastify/cors';
import rateLimit from '@fastify/rate-limit';
import multipart from '@fastify/multipart';
import pino from 'pino';

const app = fastify({
    logger: {
        transport: {
            target: 'pino-pretty',
            options: { colorize: true }
        }
    },
    disableRequestLogging: true
});

// Middleware for Stripe-style clean errors
app.setErrorHandler((error: any, request, reply) => {
    if (error.validation) {
        return reply.status(400).send({
            error: {
                type: 'invalid_request_error',
                message: 'Validation failed',
                details: error.validation
            }
        });
    }

    request.log.error(error);
    reply.status(error.statusCode || 500).send({
        error: {
            type: 'api_error',
            message: process.env.NODE_ENV === 'production'
                ? 'Internal server error'
                : error.message
        }
    });
});

import { authMiddleware } from './middleware/auth.middleware.js';

app.register(cors, { origin: true });
app.register(rateLimit, { max: 50, timeWindow: '1 minute' });
app.register(multipart);

// Global Authentication for all /api/v1 routes
app.addHook('preHandler', async (request, reply) => {
    // Skip auth for health check
    if (request.url === '/health') return;
    return authMiddleware(request, reply);
});

// Routes
import { barcodeRoutes } from './routes/barcode.routes.js';
import { documentRoutes } from './routes/document.routes.js';
import { identityRoutes } from './routes/identity.routes.js';
import { mrzRoutes } from './routes/mrz.routes.js';
import { forensicRoutes } from './routes/forensic.routes.js';

app.register(barcodeRoutes, { prefix: '/api/v1' });
app.register(documentRoutes, { prefix: '/api/v1/document' });
app.register(identityRoutes, { prefix: '/api/v1/identity' });
app.register(mrzRoutes, { prefix: '/api/v1/mrz' });
app.register(forensicRoutes, { prefix: '/api/v1/forensic' });

const start = async () => {
    try {
        const port = Number(process.env.PORT) || 3001;
        await app.listen({ port, host: '0.0.0.0' });
        console.log(`\n🚀 DevBarcode API :: http://localhost:${port}`);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

start();
