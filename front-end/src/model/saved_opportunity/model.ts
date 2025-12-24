import { deleteData, fetchData, postData } from "@/api/axiosInstance";
import { SavedOpportunityData } from "./schema";

export const createOpportunity = async (createData: any) => {
    const filterResult = await fetchData(`/saved-opportunities?filters[solicitation_number][$eq]=${createData.solicitation_number}`);
    if (filterResult && filterResult.data.data.length > 0) {
        const result = {
            warnning: "this_opportunity_is_already_saved"
        }
        return result
    } else {
        const opportunity: SavedOpportunityData = {
            title: createData.title,
            solicitation_number: createData.solicitation_number,
            due_date: createData.due_date,
            last_updated: createData.last_updated,
        }
        const result = await postData("/saved-opportunities", { data: opportunity })
        return result;
    }
}

export const getOpportunity = async () => {
    const result = await fetchData(`/saved-opportunities?filters`)
    return result
}

export const deleteOpportunity = async (documentId: string) => {
    const result = await deleteData(`/saved-opportunities/${documentId}`);
    return result;
}
