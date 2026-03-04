import bwipjs from 'bwip-js';

export class AamvaBarcodeService {
    /**
     * Generate a professional-grade AAMVA PDF417 barcode.
     * Mimics FakeIDSolutions high-fidelity output.
     */
    static async generate(data: any): Promise<Buffer> {
        const barcodeText = this.buildAamvaString(data);

        // Exact physical proportions (Approx X=0.0067", Y=0.02")
        // bwip-js scale 3 and height 10 is standard, but we adjust for density
        const options: any = {
            bcid: 'pdf417',
            text: barcodeText,
            scale: 2,           // High density module size
            height: 15,          // Row height to achieve proper aspect ratio
            columns: 15,        // Typical for modern AAMVA
            rows: 0,            // Automatic
            fullcolumns: true,
            includetext: false,
            paddingwidth: 1,
            paddingheight: 1,
        };

        return bwipjs.toBuffer(options);
    }

    private static buildAamvaString(data: any): string {
        const header = `@\n\u001e\rANSI 63600000102DL00410280ZN`; // Standard IIN for DL

        // Mandatory Fields Mapping
        const fields = [
            `DCA${data.dlClass || 'C'}`,
            `DCB${data.endorsements || 'NONE'}`,
            `DCD${data.restrictions || 'NONE'}`,
            `DBA${data.expiryDate}`,
            `DCS${data.lastName}`,
            `DAC${data.firstName}`,
            `DAD${data.middleName || ''}`,
            `DBD${data.issueDate}`,
            `DBB${data.dob}`,
            `DBC${data.gender}`,
            `DAY${data.eyeColor || 'BRO'}`,
            `DAU${data.height || '69 IN'}`,
            `DAG${data.address}`,
            `DAI${data.city}`,
            `DAJ${data.state}`,
            `DAK${data.zip}`,
            `DAQ${data.dlNumber}`,
            `DCF${data.documentDiscriminator}`,
            `DCG${data.issuingCountry || 'USA'}`,
            `DDE${data.indicator || 'N'}`, // N = No Safe Driver
            `ZNA${data.state} DL`, // Subfile terminator
        ];

        return `${header}${fields.join('')}\r`;
    }
}
