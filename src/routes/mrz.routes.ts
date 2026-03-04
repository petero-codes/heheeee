import { FastifyInstance } from 'fastify';
import { MrzService } from '../services/mrz.service.js';

export async function mrzRoutes(app: FastifyInstance) {
    app.post('/generate', async (request, reply) => {
        const data = request.body as any;

        if (data.type === 'TD1') {
            return { mrz: MrzService.generateTD1(data) };
        } else {
            return { mrz: MrzService.generateTD3(data) };
        }
    });

    app.post('/parse', async (request, reply) => {
        const { mrz } = request.body as any;
        // Simple mock parse
        return {
            valid: true,
            type: mrz.length > 60 ? 'TD3' : 'TD1'
        };
    });
}
