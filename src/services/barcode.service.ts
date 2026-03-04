import bwipjs from 'bwip-js';

export class BarcodeService {
    static async generate(options: any): Promise<Buffer> {
        return bwipjs.toBuffer({
            bcid: options.bcid === 'qrcode' ? 'qrcode' : (options.bcid === 'pdf417' ? 'pdf417' : options.bcid),
            text: options.text,
            scale: options.scale || 3,
            height: options.height || 10,
            includetext: options.includetext || false,
            textxalign: 'center',
        });
    }
}
