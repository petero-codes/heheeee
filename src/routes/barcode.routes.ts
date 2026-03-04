import type { FastifyInstance, FastifyPluginAsync } from 'fastify';
import { z } from 'zod';
import { BarcodeService } from '../services/barcode.service.js';
import { VerificationService } from '../services/verification.service.js';
import { BatchService } from '../services/batch.service.js';
import { MrzService } from '../services/mrz.service.js';
import { IdentityService } from '../services/identity.service.js';
import { ForensicService } from '../services/forensic.service.js';
import { DocumentService } from '../services/document.service.js';
import { authMiddleware } from '../middleware/auth.middleware.js';

import { AamvaBarcodeService } from '../services/aamva.service.js';

const generateSchema = z.object({
    type: z.enum(['pdf417', 'qrcode', 'code128', 'datamatrix']),
    text: z.string().min(1),
    scale: z.number().min(1).max(10).default(3),
    height: z.number().min(1).max(500).optional(),
    includetext: z.boolean().default(false),
});

const aamvaSchema = z.object({
    persona: z.any()
});

export const barcodeRoutes: FastifyPluginAsync = async (fastify) => {
    fastify.post('/generate', async (request, reply) => {
        const body = generateSchema.parse(request.body);
        const buffer = await BarcodeService.generate({
            bcid: body.type,
            text: body.text,
            scale: body.scale,
            height: body.height,
            includetext: body.includetext
        });
        reply.type('image/png').send(buffer);
    });

    fastify.post('/aamva/generate', async (request, reply) => {
        const { persona } = aamvaSchema.parse(request.body);
        const buffer = await AamvaBarcodeService.generate(persona);
        reply.type('image/png').send(buffer);
    });

    fastify.post('/verify', async (request, reply) => {
        if (request.isMultipart()) {
            const data = await request.file();
            if (!data) throw new Error('No file uploaded');
            return VerificationService.verify(await data.toBuffer());
        }
        const { base64 } = z.object({ base64: z.string() }).parse(request.body);
        return VerificationService.verifyBase64(base64);
    });

    fastify.post('/batch', async (request, reply) => {
        const { items } = z.object({ items: z.array(z.any()) }).parse(request.body);
        const zipStream = await BatchService.processBatch(items);
        reply.header('Content-Type', 'application/zip')
            .header('Content-Disposition', 'attachment; filename=barcodes.zip')
            .send(zipStream);
    });

    // Standard Barcode Routes Only
};
