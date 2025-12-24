import { deleteData, fetchData, postData } from "@/api/axiosInstance";
import { UploadedFile } from "./schema";
import config from "@/config";

export const uploadFile = async (uploadFile: File): Promise<UploadedFile[]> => {
    const formData = new FormData();
    formData.append('files', uploadFile);

    const result = await postData('/upload',
        formData,
        {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        }
    );
    const data = result.data;

    return data.map((item: any) => {
        const data: UploadedFile = {
            id: item.id,
            documentId: item.documentId,
            url: item.url,
            ext: item.ext,
            name: item.name,
            size: item.size
        }
        return data
    })
}

export const deleteUploadDocument = async (id: number) => {
    const result = await deleteData(`/upload/files/${id}`);
    return result;
}

export const getFile = async (id: number): Promise<UploadedFile | undefined> => {
    const result = await fetchData(`/upload/files/${id}`)
    const item = result.data;
    const uploadedFile: UploadedFile = {
        documentId: item.documentId,
        ext: item.ext,
        id: item.id,
        name: item.name,
        size: item.size,
        url: item.url
    }
    return uploadedFile
}

export const getFileUrl = async (id: number): Promise<string | undefined> => {
    const result = await getFile(id);
    if (result) {
        return `${config.server.baseUrl}${result.url}`
    } else {
        return undefined
    }
}