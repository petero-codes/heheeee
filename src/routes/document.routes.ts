import { FastifyInstance } from 'fastify';
import { DocumentService } from '../services/document.service.js';
import { IdentityService } from '../services/identity.service.js';
import crypto from 'crypto';

export async function documentRoutes(app: FastifyInstance) {
    // Bank Statement Generation
    app.post('/bank-statement', async (request, reply) => {
        const data = request.body as any;
        const statement = DocumentService.generateBankStatement(data);
        return statement;
    });

    // Utility Bill Generation
    app.post('/utility-bill', async (request, reply) => {
        const data = request.body as any;
        const bill = DocumentService.generateUtilityBill(data);
        return bill;
    });

    // Persona Generation for forms
    app.get('/persona', async (request, reply) => {
        const { country } = request.query as any;
        return IdentityService.generatePersona(country || 'US');
    });

    // ID/Passport production simulation
    app.post('/produce', async (request, reply) => {
        const body = request.body as any;
        const jurisdiction = body.country || 'US';
        const securityFeatures = IdentityService.getSecurityFeatures(jurisdiction.split('-')[0], jurisdiction.split('-')[1] || 'Standard');

        // Simulate a "produced" document result with high-fidelity indicators
        return {
            success: true,
            jobId: `job_${Math.random().toString(36).slice(2, 11)}`,
            documentId: `${body.type.split('_')[0]}_${Math.random().toString(36).slice(2, 11).toUpperCase()}`,
            status: 'COMPLETED',
            downloadUrl: `/api/v1/download/${Math.random().toString(36).slice(2, 11)}`,
            previewUrl: `/api/v1/preview/${Math.random().toString(36).slice(2, 11)}`,
            metadata: {
                type: body.type,
                country: body.country,
                data: body.data,
                securityFeatures,
                forensicHash: crypto.createHash('sha256').update(JSON.stringify(body.data)).digest('hex'),
                generatedAt: new Date().toISOString()
            }
        };
    });
}
