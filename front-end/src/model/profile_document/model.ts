import { deleteData, fetchData, postData } from "@/api/axiosInstance";
import { ProfileDocumentData } from "./schema";


export const createDocument = async (data: ProfileDocumentData): Promise<ProfileDocumentData> => {
    const result = await postData("/profile-documents", JSON.stringify({
        data
    }))
    const profileDocument = result.data.data
    return {
        id: profileDocument.id,
        documentId: profileDocument.documentId,
        file_name: profileDocument.file_name,
        file_size: profileDocument.file_size,
        document_type: profileDocument.document_type,
        file_type: profileDocument.file_type,
        file_id: profileDocument.file_id,
        createdAt: profileDocument.createdAt,
        publishedAt: profileDocument.publishedAt,
        updatedAt: profileDocument.updatedAt
    };
}
export const getDocument = async (userId: number): Promise<ProfileDocumentData[]> => {
    const result = await fetchData(`/profile-documents?filters[users_permissions_user][id][$eq]=${userId}`)
    const data = result.data.data
    return data.map((item: any) => {
        const profileDocument: ProfileDocumentData = {
            id: item.id,
            documentId: item.document_id,
            file_name: item.file_name,
            file_size: item.file_size,
            document_type: item.document_type,
            file_type: item.file_type,
            file_id: item.file_id,
            createdAt: item.createdAt,
            publishedAt: item.publishedAt,
            updatedAt: item.updatedAt
        }
        return profileDocument
    })
}
export const deleteDocument = async (documentId: string) => {
    const result = await deleteData(`/profile-documents/${documentId}`);
    return result;
}

