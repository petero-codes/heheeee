export class AamvaParser {
    static parse(raw: string): Record<string, string> {
        const decoded: Record<string, string> = {};

        // Split the raw string by newline to find designator lines
        const lines = raw.split('\n');

        const parseDate = (dateStr: string) => {
            if (!dateStr || dateStr.length !== 8) return dateStr;
            // AAMVA date format is usually MMDDYYYY or YYYYMMDD depending on standard version,
            // assuming MMDDYYYY for general case or parsing YYYYMMDD if specified.
            // A common standard is MMDDYYYY for dates like DBB, DBA
            // Let's check if the first 4 chars are > 1900 (making it YYYYMMDD) or not.
            const part1 = parseInt(dateStr.slice(0, 4));
            if (part1 > 1900) {
                // YYYYMMDD
                const y = dateStr.slice(0, 4);
                const m = dateStr.slice(4, 6);
                const d = dateStr.slice(6, 8);
                return `${y}-${m}-${d}`;
            } else {
                // MMDDYYYY
                const m = dateStr.slice(0, 2);
                const d = dateStr.slice(2, 4);
                const y = dateStr.slice(4, 8);
                return `${y}-${m}-${d}`;
            }
        };

        for (const line of lines) {
            let part = line.trim();
            // sometimes designators start right after some header info like ANSI
            // but usually they are on their own line starting with 3 chars: DAJ, DAC, etc.

            // Clean up any stray carriage returns
            part = part.replace(/\r/g, '');

            if (part.includes('DAJ')) {
                const idx = part.indexOf('DAJ');
                decoded.state = part.substring(idx + 3).trim();
            }
            if (part.includes('DAC')) {
                const idx = part.indexOf('DAC');
                decoded.first_name = part.substring(idx + 3).trim();
            }
            if (part.includes('DCS')) {
                const idx = part.indexOf('DCS');
                decoded.last_name = part.substring(idx + 3).trim();
            }
            if (part.includes('DBB')) {
                const idx = part.indexOf('DBB');
                decoded.dob = parseDate(part.substring(idx + 3, idx + 3 + 8));
            }
            if (part.includes('DAQ')) {
                const idx = part.indexOf('DAQ');
                decoded.license_number = part.substring(idx + 3).trim();
            }
            if (part.includes('DBA')) {
                const idx = part.indexOf('DBA');
                decoded.expiration = parseDate(part.substring(idx + 3, idx + 3 + 8));
            }
        }

        return decoded;
    }
}
