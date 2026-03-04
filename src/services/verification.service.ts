import { BinaryBitmap, HybridBinarizer, RGBLuminanceSource, MultiFormatReader, DecodeHintType, BarcodeFormat } from '@zxing/library';
import sharp from 'sharp';
import { AamvaParser } from '../utils/aamva.parser.js';

export class VerificationService {
    private static reader = new MultiFormatReader();

    static async verify(imageBuffer: Buffer): Promise<any> {
        try {
            const { data, info } = await sharp(imageBuffer).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
            const len = info.width * info.height;
            const luminances = new Uint8ClampedArray(len);
            for (let i = 0; i < len; i++) {
                const r = data[i * 4];
                const g = data[i * 4 + 1];
                const b = data[i * 4 + 2];
                luminances[i] = (0.2126 * r + 0.7152 * g + 0.0722 * b) & 0xFF;
            }
            const source = new RGBLuminanceSource(luminances, info.width, info.height);
            const bitmap = new BinaryBitmap(new HybridBinarizer(source));
            const hints = new Map();
            hints.set(DecodeHintType.POSSIBLE_FORMATS, [BarcodeFormat.PDF_417, BarcodeFormat.QR_CODE]);
            const result = this.reader.decode(bitmap, hints);

            const rawText = result.getText();
            const decodedResult = AamvaParser.parse(rawText);

            return {
                valid: true,
                type: result.getBarcodeFormat().toString(),
                raw: rawText,
                decoded: decodedResult,
                confidence: 1.0
            };
        } catch (err) {
            return { valid: false, error: err instanceof Error ? err.message : 'Unknown error' };
        }
    }

    static async verifyBase64(base64: string): Promise<any> {
        const buffer = Buffer.from(base64.split(',')[1] || base64, 'base64');
        return this.verify(buffer);
    }
}
