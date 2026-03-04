import crypto from 'crypto';

export class IdentityService {
    private static firstNames = ['James', 'Mary', 'Robert', 'Patricia', 'John', 'Jennifer', 'Michael', 'Linda', 'David', 'Elizabeth', 'Alexander', 'Sophia', 'Christopher', 'Emma', 'Daniel', 'Olivia', 'William', 'Ava', 'Mason', 'Isabella', 'Liam', 'Mia', 'Benjamin', 'Charlotte'];
    private static lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Sterling', 'Eriksson', 'Blackwood', 'Chen', 'Vance', 'Moreau', 'Hansen', 'O’Connor', 'Schmidt', 'Rossi', 'Dubois'];
    private static states = ['WA', 'CA', 'NY', 'TX', 'FL', 'IL', 'PA', 'OH', 'GA', 'NC'];

    // AAMVA Codes
    private static eyeColors = ['BLU', 'BRO', 'GRN', 'HAZ', 'GRY', 'BLK', 'MAR', 'PNK', 'DIC'];
    private static hairColors = ['BLK', 'BNW', 'BRO', 'GRY', 'RED', 'SDY', 'WHI', 'BAL'];

    private static cities: Record<string, string[]> = {
        'WA': ['Seattle', 'Spokane', 'Tacoma'],
        'CA': ['Los Angeles', 'San Francisco', 'San Diego'],
        'NY': ['New York City', 'Buffalo', 'Rochester'],
        'TX': ['Houston', 'Austin', 'Dallas'],
        'FL': ['Miami', 'Orlando', 'Tampa'],
        'UK': ['London', 'Manchester', 'Birmingham', 'Edinburgh'],
        'GB': ['London', 'Birmingham', 'Glasgow', 'Liverpool'],
        'DE': ['Berlin', 'Munich', 'Hamburg', 'Cologne'],
        'FR': ['Paris', 'Marseille', 'Lyon', 'Toulouse'],
        'ES': ['Madrid', 'Barcelona', 'Valencia', 'Seville'],
        'CAN': ['Toronto', 'Vancouver', 'Montreal']
    };

    private static nationalities: Record<string, string> = {
        'gb': 'British',
        'de': 'German',
        'fr': 'French',
        'es': 'Spanish',
        'ca': 'Canadian',
        'no': 'Norwegian',
        'us': 'American'
    };

    static generatePersona(country: string = 'US'): any {
        const countryKey = country.toUpperCase();
        const firstName = this.firstNames[Math.floor(Math.random() * this.firstNames.length)];
        const lastName = this.lastNames[Math.floor(Math.random() * this.lastNames.length)];
        const middleName = Math.random() > 0.3 ? this.firstNames[Math.floor(Math.random() * this.firstNames.length)] : '';

        let state = 'N/A';
        let city = 'N/A';

        if (countryKey === 'US') {
            state = this.states[Math.floor(Math.random() * this.states.length)];
            const cityList = this.cities[state] || ['Springfield', 'Riverside'];
            city = cityList[Math.floor(Math.random() * cityList.length)];
        } else {
            const lookupKey = countryKey === 'CA' ? 'CAN' : (countryKey === 'GB' ? 'GB' : countryKey);
            const cityList = this.cities[lookupKey] || ['Capital City', 'Region Center'];
            city = cityList[Math.floor(Math.random() * cityList.length)];
            state = countryKey === 'UK' || countryKey === 'GB' ? 'England' : 'Province';
        }

        const zip = Math.floor(10000 + Math.random() * 89999).toString();
        const streetNum = Math.floor(100 + Math.random() * 8999);
        const streetNames = ['Horizon Blvd', 'Maple Ave', 'Oak St', 'Main St', 'Skyline Dr'];
        const street = streetNames[Math.floor(Math.random() * streetNames.length)];

        // Birth Date (formatted for AAMVA: MMDDYYYY)
        const dobYear = 1970 + Math.floor(Math.random() * 35);
        const dobMonth = Math.floor(1 + Math.random() * 11).toString().padStart(2, '0');
        const dobDay = Math.floor(1 + Math.random() * 27).toString().padStart(2, '0');
        const birthDate = `${dobMonth}${dobDay}${dobYear}`;

        // Issue and Expiry Dates
        const issueYear = 2020 + Math.floor(Math.random() * 4);
        const issueMonth = Math.floor(1 + Math.random() * 11).toString().padStart(2, '0');
        const issueDay = Math.floor(1 + Math.random() * 27).toString().padStart(2, '0');
        const issueDate = `${issueMonth}${issueDay}${issueYear}`;
        const expiryDate = `${issueMonth}${issueDay}${issueYear + 8}`;

        const eyeColor = this.eyeColors[Math.floor(Math.random() * this.eyeColors.length)];
        const hairColor = this.hairColors[Math.floor(Math.random() * this.hairColors.length)];
        const heightInches = Math.floor(60 + Math.random() * 18);
        const weightLb = Math.floor(120 + Math.random() * 100);

        const dlNumber = `${state.charAt(0)}${Math.floor(100000000 + Math.random() * 899999999)}`;
        const documentDiscriminator = `N${Math.floor(1000000000 + Math.random() * 8999999999)}`;
        const icn = `${Math.floor(1000000000000000 + Math.random() * 8999999999999999)}`;

        const p = {
            name: `${firstName} ${lastName}`,
            firstName,
            lastName,
            middleName,
            gender: Math.random() > 0.5 ? 'M' : 'F',
            dob: birthDate,
            issueDate,
            expiryDate,
            dlNumber,
            documentDiscriminator,
            icn,
            address: `${streetNum} ${street}`,
            city,
            state,
            zip,
            eyeColor,
            hairColor,
            height: heightInches.toString(),
            weight: weightLb.toString(),
            restrictions: 'NONE',
            endorsements: 'NONE',
            country,
            nationality: this.nationalities[country.toLowerCase()] || 'UTO',
            timestamp: new Date().toISOString()
        };

        return {
            ...p,
            securityFeatures: this.getSecurityFeatures(country, state),
            mrz: this.generateMRZ(p)
        };
    }

    static getSecurityFeatures(country: string, state: string): any {
        const features: any = {
            stamps: [],
            watermarks: [],
            securityLayers: ['OVI', 'Holographic Overprint']
        };

        if (country === 'US' || country === 'us') {
            features.stamps.push(`${state} State Seal`, 'AAMVA Standard 2020');
            features.securityLayers.push('UV Ghost Image', 'Microprint Text');
        }

        return features;
    }

    static generateMRZ(p: any): string[] {
        const calculateCheckDigit = (str: string) => {
            const weights = [7, 3, 1];
            let sum = 0;
            for (let i = 0; i < str.length; i++) {
                const char = str[i];
                let val = 0;
                if (char >= '0' && char <= '9') val = parseInt(char);
                else if (char >= 'A' && char <= 'Z') val = char.charCodeAt(0) - 55;
                else if (char === '<') val = 0;
                sum += val * weights[i % 3];
            }
            return (sum % 10).toString();
        };

        const country = (p.country === 'gb' || p.country === 'GB') ? 'GBR' : (p.country === 'us' || p.country === 'US') ? 'USA' : p.country.toUpperCase().padEnd(3, '<');
        const docNo = p.dlNumber.slice(0, 9).toUpperCase().padEnd(9, '<');
        const docNoCK = calculateCheckDigit(docNo);

        // Line 1: I<Type><Country><DocNo><CK><Optional>
        const line1 = `IR${country}${docNo}${docNoCK}${''.padEnd(15, '<')}`;

        // Line 2: <Birth><CK><Sex><Exp><CK><Nationality><Optional><CompositeCK>
        const dobArr = p.dob.match(/.{1,2}/g) || []; // MMDDYYYY -> [MM, DD, YY, YY]
        const dobFormatted = `${dobArr[2] || '00'}${dobArr[0] || '00'}${dobArr[1] || '00'}`;
        const dobCK = calculateCheckDigit(dobFormatted);

        const expArr = p.expiryDate.match(/.{1,2}/g) || [];
        const expFormatted = `${expArr[2] || '00'}${expArr[0] || '00'}${expArr[1] || '00'}`;
        const expCK = calculateCheckDigit(expFormatted);

        const sex = p.gender === 'F' ? 'F' : 'M';
        const nationality = country;

        let line2 = `${dobFormatted}${dobCK}${sex}${expFormatted}${expCK}${nationality}${''.padEnd(11, '<')}`;
        const compositeStr = `${line1.slice(5, 15)}${line2.slice(0, 7)}${line2.slice(8, 15)}`;
        const compositeCK = calculateCheckDigit(compositeStr);
        line2 += compositeCK;

        // Line 3: Name
        const namePart = `${p.lastName.toUpperCase()}<<${p.firstName.toUpperCase()}`.replace(/\s+/g, '<');
        const line3 = namePart.padEnd(30, '<').slice(0, 30);

        return [line1, line2, line3];
    }
}
