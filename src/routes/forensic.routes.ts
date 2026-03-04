import { FastifyInstance } from 'fastify';
import { ForensicService } from '../services/forensic.service.js';

export async function forensicRoutes(app: FastifyInstance) {
    // Real-time status for the "Engine" visualizations
    app.get('/status', async (request, reply) => {
        return ForensicService.getRealTimeStatus();
    });

    // EXIF cleaning
    app.post('/clean', async (request, reply) => {
        const data = await request.file();
        if (!data) {
            return reply.status(400).send({ error: 'No file uploaded' });
        }

        const buffer = await data.toBuffer();
        const cleaned = await ForensicService.cleanMetadata(buffer);

        reply.type('application/octet-stream');
        return cleaned;
    });
}
