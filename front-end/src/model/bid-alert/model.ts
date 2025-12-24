import { deleteData, fetchData, postData, putData } from "@/api/axiosInstance";
import { BidAlertData } from "./schema";

export const createBidAlert = async (createData: any) => {
    const bid: BidAlertData = {
        search_query: createData.search_query,
        frequency: createData.frequency,
        notice_types: createData.notice_type,
        active: createData.active,
        user_id: createData.userId
    }
    const result = await postData("/bid-alerts", JSON.stringify({ data: bid }))
    return result;
}

export const getBidAlert = async () => {
    const result = await fetchData(`/bid-alerts?filters`)
    return result
}

export const updateBidAlert = async (documentId: string, data: any) => {
    const reuslt = await putData(`/bid-alerts/${documentId}`, { data: { active: data } });
    return reuslt
}

export const deleteBidAlert = async (documentId: string) => {
    const result = await deleteData(`/bid-alerts/${documentId}`);
    return result;
}