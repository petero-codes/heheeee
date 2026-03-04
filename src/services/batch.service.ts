import archiver from 'archiver';
import { BarcodeService } from './barcode.service.js';
import { Readable } from 'stream';

export class BatchService {
    static async processBatch(items: any[]): Promise<Readable> {
        const archive = archiver('zip', { zlib: { level: 9 } });
        const passThrough = new Readable({ read() { } });

        // This is a simple implementation for the ZIP stream
        archive.pipe(passThrough as any);

        for (const item of items) {
            try {
                const buffer = await BarcodeService.generate(item.options);
                archive.append(buffer, { name: item.filename });
            } catch (err) {
                console.error(`Failed to generate ${item.filename}:`, err);
            }
        }

        archive.finalize();
        return archive as any;
    }
}
