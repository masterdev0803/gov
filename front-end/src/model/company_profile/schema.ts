
export interface CompanyProfileData {
    documentId?: string,
    company_name: string,
    company_address: string,
    region: string,
    uei: string,
    cage_code: string,
    website: string,
    description: string,
    naics_codes: string[],
    users_permissions_user: number
}

export const calcProgress = (profile: CompanyProfileData): number => {
    const keys = Object.keys(profile);
    const sum = keys.reduce((s, key) => {
        const item = profile[key as keyof CompanyProfileData];
        if (typeof item === "string" && item !== "") {
            s += 1;
        } else if (typeof item === "object" && (item as string[]).length > 0) {
            s += 1;
        } else if (typeof item === "number") {
            s += 1;
        }
        return s
    }, 0)
    return sum / keys.length
}