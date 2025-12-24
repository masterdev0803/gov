import { fetchData, postData, putData } from "@/api/axiosInstance";
import { GeneralProposal } from "./schema";

export const createProfile = async (data: GeneralProposal): Promise<GeneralProposal> => {
    const result = await postData("/generate-proposals",
        {
            data
        }
    );
    const profile = result.data;
    return {
        id: profile.id,
        documentId: profile.documentId,
        country: profile.country,
        company: profile.company,
        department: profile.department,
        phone_number: profile.phone_number,
        title: profile.title,
        avatar_id: profile.avatar_id,
        users_permissions_user: profile.users_permissions_user
    }
}

export const getProfile = async (userId: number): Promise<GeneralProposal | undefined> => {
    const result = await fetchData(`/generate-proposals?filters[users_permissions_user][id][$eq]=${userId}`)
    const data = result.data.data;
    if (data.length > 0) {
        const profile = data[0]
        return {
            id: profile.id,
            documentId: profile.documentId,
            country: profile.country,
            company: profile.company,
            department: profile.department,
            phone_number: profile.phone_number,
            title: profile.title,
            avatar_id: profile.avatar_id,
            users_permissions_user: profile.users_permissions_user
        }
    } else {
        return undefined
    }
}

export const updateProfile = async (documentId: string, data: GeneralProposal): Promise<GeneralProposal> => {
    const result = await putData(
        `/generate-proposals/${documentId}`,
        {
            data
        }
    );
    const profile = result.data;
    return {
        id: profile.id,
        documentId: profile.documentId,
        country: profile.country,
        company: profile.company,
        department: profile.department,
        phone_number: profile.phone_number,
        title: profile.title,
        avatar_id: profile.avatar_id,
        users_permissions_user: profile.users_permissions_user
    };
};