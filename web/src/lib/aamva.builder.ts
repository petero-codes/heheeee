import { State } from "./constants";

export class AamvaBuilder {
    static build(formData: Record<string, string>, state: State | null): string {
        const iin = "636000"; // Generic Issuer Identification Number
        const version = "08"; // AAMVA DL/ID Version Number
        const jurisdictionVersion = "00"; // Jurisdiction-specific Details

        let subfileContent = "";

        if (state) subfileContent += `DAJ${state.id}\n`;
        if (formData.firstName) subfileContent += `DAC${formData.firstName.toUpperCase()}\n`;
        if (formData.lastName) subfileContent += `DCS${formData.lastName.toUpperCase()}\n`;
        if (formData.middleName) subfileContent += `DAD${formData.middleName.toUpperCase()}\n`;
        if (formData.dob) subfileContent += `DBB${formData.dob}\n`;
        if (formData.dlNumber) subfileContent += `DAQ${formData.dlNumber.toUpperCase()}\n`;
        if (formData.expiration) subfileContent += `DBA${formData.expiration}\n`;
        if (formData.address) subfileContent += `DAG${formData.address.toUpperCase()}\n`;
        if (formData.city) subfileContent += `DAI${formData.city.toUpperCase()}\n`;
        if (formData.zipCode) subfileContent += `DAK${formData.zipCode.toUpperCase()}\n`;
        if (formData.sex) subfileContent += `DBC${formData.sex === 'M' ? '1' : formData.sex === 'F' ? '2' : '9'}\n`;
        if (formData.height) subfileContent += `DAU${formData.height}\n`;
        if (formData.weight) subfileContent += `DAW${formData.weight.padStart(3, '0')}\n`;
        if (formData.dd) subfileContent += `DCF${formData.dd.toUpperCase()}\n`;
        if (formData.icn) subfileContent += `DCG${formData.icn.toUpperCase()}\n`;
        if (formData.issueDate) subfileContent += `DBD${formData.issueDate}\n`;

        const subfileLength = subfileContent.length.toString().padStart(4, "0");
        const subfileHeader = `DL${version}${jurisdictionVersion}${subfileLength}`;
        const header = `@\n\x1E\rANSI ${iin}000000${version}0000000000`; // Standard AAMVA Header format

        return header + "\n" + subfileHeader + "\n" + subfileContent;
    }
}
