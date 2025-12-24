import { fetchData, putData, deleteData } from "@/api/axiosInstance";

export const getNewAlert = async (data?: any) => {
    const url = `/new-alerts?filters[user_id][$eq]=${data}`;
    const result = await fetchData(url);
    return result;
}

export const updateNewAlert = async (id: string, data: any) => {
    debugger
    const reuslt = await putData(`/new-alerts/${id}`, JSON.stringify({ data: { active: data } }));
    return reuslt
}

export const deleteNewAlert = async (data: string) => {
    const result = await deleteData(`/new-alerts/${data}`);
    return result;
}
