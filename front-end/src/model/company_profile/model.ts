import { fetchData, postData, putData } from "@/api/axiosInstance";
import { CompanyProfileData } from "./schema";


export const createProfile = async (userId: number) => {
    const data: CompanyProfileData = {
        company_name: "",
        company_address: "",
        region: "",
        uei: "",
        cage_code: "",
        website: "",
        description: "",
        naics_codes: [],
        users_permissions_user: userId
    }

    const result = await postData("/company-profiles", {
        data
    })

    return result
}

export const getProfile = async (userId: number) => {
    const result = await fetchData(`/company-profiles?filters[users_permissions_user][id][$eq]=${userId}`)
    return result
}

export const updateProfile = async (companyDocumentId: string, data: any) => {
    const reuslt = await putData(`/company-profiles/${companyDocumentId}`, { data });
    return reuslt
}