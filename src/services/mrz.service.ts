import { BarcodeService } from './barcode.service.js';

export class MrzService {
    /**
     * ICAO 9303 Checksum Calculation
     * Weighting: 7, 3, 1
     */
    static calculateChecksum(str: string): number {
        const weights = [7, 3, 1];
        let sum = 0;

        for (let i = 0; i < str.length; i++) {
            const char = str[i].toUpperCase();
            let val = 0;

            if (char === '<') {
                val = 0;
            } else if (char >= '0' && char <= '9') {
                val = parseInt(char);
            } else if (char >= 'A' && char <= 'Z') {
                val = char.charCodeAt(0) - 'A'.charCodeAt(0) + 10;
            }

            sum += val * weights[i % 3];
        }

        return sum % 10;
    }

    static formatField(text: string, length: number): string {
        const clean = (text || '').replace(/[^A-Za-z0-9]/g, '<').toUpperCase();
        return clean.padEnd(length, '<').substring(0, length);
    }

    static generateTD3(data: any): string[] {
        // Line 1: P<[COUNTRY][SURNAME]<<[GIVENNAMES]
        const country = this.formatField(data.country, 3);
        const surname = (data.surname || '').replace(/[^A-Z0-9]/g, '<').toUpperCase();
        const givenNames = (data.givenNames || '').replace(/[^A-Z0-9]/g, '<').toUpperCase();

        let line1 = `P<${country}${surname}<<${givenNames}`;
        line1 = line1.padEnd(44, '<').substring(0, 44);

        // Line 2: [DOC#][C][CTRY][DOB][C][SEX][EXP][C][PERSONAL][C][C]
        const docNum = this.formatField(data.docNumber, 9);
        const docCheck = this.calculateChecksum(docNum);

        const nationality = this.formatField(data.nationality, 3);

        const dob = this.formatField(data.dob, 6); // YYMMDD
        const dobCheck = this.calculateChecksum(dob);

        const sex = (data.sex || '<').toUpperCase().substring(0, 1);

        const expiry = this.formatField(data.expiry, 6); // YYMMDD
        const expiryCheck = this.calculateChecksum(expiry);

        const personal = this.formatField(data.personalNumber, 14);
        const personalCheck = this.calculateChecksum(personal);

        // Final composite checksum
        const compositeStr = docNum + docCheck + dob + dobCheck + expiry + expiryCheck + personal + personalCheck;
        const compositeCheck = this.calculateChecksum(compositeStr);

        const line2 = `${docNum}${docCheck}${nationality}${dob}${dobCheck}${sex}${expiry}${expiryCheck}${personal}${personalCheck}${compositeCheck}`;

        return [line1, line2.padEnd(44, '<').substring(0, 44)];
    }

    /**
     * TD1: 3 lines, 30 chars each
     */
    static generateTD1(data: any): string[] {
        // Line 1: I<[COUNTRY][DOC#][C][PERSONAL(OPTIONAL)]
        const docNum = this.formatField(data.docNumber, 9);
        const docCheck = this.calculateChecksum(docNum);
        const personal1 = this.formatField(data.personalNumber || '', 15);
        const line1 = `I<${this.formatField(data.country, 3)}${docNum}${docCheck}${personal1}`;

        // Line 2: [DOB][C][SEX][EXP][C][CTRY][CTZ(OPTIONAL)][C]
        const dob = this.formatField(data.dob, 6);
        const dobCheck = this.calculateChecksum(dob);
        const sex = (data.sex || '<').toUpperCase().substring(0, 1);
        const expiry = this.formatField(data.expiry, 6);
        const expiryCheck = this.calculateChecksum(expiry);
        const ctry = this.formatField(data.nationality, 3);
        const ctz = this.formatField(data.citizenship || '', 3);

        const compositeStr = docNum + docCheck + personal1 + dob + dobCheck + expiry + expiryCheck;
        const compositeCheck = this.calculateChecksum(compositeStr);

        const line2 = `${dob}${dobCheck}${sex}${expiry}${expiryCheck}${ctry}${ctz}<${compositeCheck}`;

        // Line 3: [SURNAME]<<[GIVEN NAMES]
        const surname = (data.surname || '').replace(/[^A-Z0-9]/g, '<').toUpperCase();
        const givenNames = (data.givenNames || '').replace(/[^A-Z0-9]/g, '<').toUpperCase();
        let line3 = `${surname}<<${givenNames}`;
        line3 = line3.padEnd(30, '<').substring(0, 30);

        return [line1.substring(0, 30), line2.substring(0, 30), line3];
    }
}
