export type State = {
    id: string;
    name: string;
    verified?: boolean;
    isNew?: boolean;
};

export type AamvaField = {
    id: string;
    label: string;
    placeholder?: string;
    icon?: string;
    type?: "text" | "select";
    options?: string[];
    unit?: string;
    span?: number;
    tooltip?: string;
};

export const US_STATES: State[] = [
    { id: "AL", name: "Alabama" }, { id: "AK", name: "Alaska", verified: true }, { id: "AZ", name: "Arizona" },
    { id: "AR", name: "Arkansas", verified: true }, { id: "CA", name: "California", isNew: true }, { id: "CO", name: "Colorado" },
    { id: "CT", name: "Connecticut", verified: true }, { id: "DE", name: "Delaware", verified: true }, { id: "FL", name: "Florida" },
    { id: "GA", name: "Georgia" }, { id: "HI", name: "Hawaii" }, { id: "ID", name: "Idaho" },
    { id: "IL", name: "Illinois" }, { id: "IN", name: "Indiana" }, { id: "IA", name: "Iowa" },
    { id: "KS", name: "Kansas" }, { id: "KY", name: "Kentucky" }, { id: "LA", name: "Louisiana" },
    { id: "ME", name: "Maine", verified: true }, { id: "MD", name: "Maryland" }, { id: "MA", name: "Massachusetts", verified: true },
    { id: "MI", name: "Michigan" }, { id: "MN", name: "Minnesota", verified: true }, { id: "MS", name: "Mississippi" },
    { id: "MO", name: "Missouri" }, { id: "MT", name: "Montana" }, { id: "NE", name: "Nebraska" },
    { id: "NV", name: "Nevada" }, { id: "NH", name: "New Hampshire" }, { id: "NJ", name: "New Jersey", verified: true },
    { id: "NM", name: "New Mexico", verified: true }, { id: "NY", name: "New York" }, { id: "NC", name: "North Carolina", verified: true },
    { id: "ND", name: "North Dakota" }, { id: "OH", name: "Ohio", verified: true }, { id: "OK", name: "Oklahoma", verified: true },
    { id: "OR", name: "Oregon" }, { id: "PA", name: "Pennsylvania" }, { id: "RI", name: "Rhode Island" },
    { id: "SC", name: "South Carolina" }, { id: "SD", name: "South Dakota" }, { id: "TN", name: "Tennessee", verified: true },
    { id: "TX", name: "Texas" }, { id: "UT", name: "Utah" }, { id: "VT", name: "Vermont" },
    { id: "VA", name: "Virginia", verified: true }, { id: "WA", name: "Washington", isNew: true }, { id: "WV", name: "West Virginia", verified: true },
    { id: "WI", name: "Wisconsin" }, { id: "WY", name: "Wyoming", verified: true }
];

export const AAMVA_FIELDS: AamvaField[] = [
    { id: "dlNumber", label: "DL Number", placeholder: "H655435851100", icon: "help", span: 3, tooltip: "Enter exact Driving License number" },
    { id: "firstName", label: "First name", placeholder: "John", icon: "barcode", span: 3 },
    { id: "lastName", label: "Last name", placeholder: "Doe", icon: "barcode", span: 3 },
    { id: "middleName", label: "Middle name", placeholder: "", icon: "help", span: 3, tooltip: "Include middle name or initial if applicable" },
    { id: "address", label: "Address", placeholder: "24044 SW 109THPATH", span: 3 },
    { id: "city", label: "City", placeholder: "Homestead", span: 3 },
    { id: "zipCode", label: "Zip code", placeholder: "330325131", span: 2 },
    { id: "dlClass", label: "DL Class", placeholder: "C", span: 1 },
    { id: "sex", label: "Sex", placeholder: "M", type: "select", options: ["M", "F", "X"], span: 1 },
    { id: "donor", label: "Donor", placeholder: "No", type: "select", options: ["No", "Yes"], span: 1 },
    { id: "birthDate", label: "Birth date", placeholder: "01151970", icon: "help", span: 2, tooltip: "MMDDYYYY format" },
    { id: "issueDate", label: "Issue date", placeholder: "08262021", icon: "help", span: 2, tooltip: "MMDDYYYY format" },
    { id: "expiryDate", label: "Expiry date", placeholder: "01152028", icon: "help", span: 2, tooltip: "MMDDYYYY format" },
    { id: "eyeColor", label: "Eye Color", type: "select", options: ["BLU", "BRO", "GRN", "HAZ", "GRY", "BLK", "MAR", "PNK", "DIC"], span: 2 },
    { id: "hairColor", label: "Hair Color", type: "select", options: ["BLK", "BNW", "BRO", "GRY", "RED", "SDY", "WHI", "BAL"], span: 2 },
    { id: "height", label: "Height (in.)", placeholder: "69", span: 2 },
    { id: "weight", label: "Weight (lb.)", placeholder: "169", span: 2 },
    { id: "dd", label: "DD", placeholder: "N322108265187", icon: "help", span: 3, tooltip: "Document Discriminator number" },
    { id: "icn", label: "ICN", placeholder: "0100385619573853", icon: "help", span: 3, tooltip: "Inventory Control Number" },
    { id: "restrictions", label: "Restrictions", placeholder: "NONE", span: 2 },
    { id: "endorsement", label: "Endorsement", placeholder: "NONE", span: 2 },
    { id: "safeDriver", label: "Safe Driver", type: "select", options: ["N", "Y"], icon: "help", span: 2, tooltip: "Safe Driver Indicator" },
];
