import type { FastifyRequest, FastifyReply } from 'fastify';
import { AuthService } from '../services/auth.service.js';

export const authMiddleware = async (request: FastifyRequest, reply: FastifyReply) => {
    let key = request.headers['x-api-key'] as string;

    // Support Bearer token from frontend
    const authHeader = request.headers['authorization'];
    if (!key && authHeader?.startsWith('Bearer ')) {
        key = authHeader.substring(7);
    }

    if (!key) return reply.status(401).send({ error: { type: 'authentication_error', message: 'API key missing' } });

    const customer = await AuthService.validateKey(key);
    if (!customer) return reply.status(401).send({ error: { type: 'authentication_error', message: 'Invalid API key' } });

    (request as any).customer = customer;
};
