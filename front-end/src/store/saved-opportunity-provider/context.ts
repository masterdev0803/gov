import { createContext } from "react";
import { SavedOpportunityData } from "@/model/saved_opportunity/schema";
import { BasicContextType } from "../base-context-type";

export interface SavedOpportunityBasicType extends BasicContextType {
    opportunity: SavedOpportunityData | undefined,
}

export interface SavedOpportunityContextType extends SavedOpportunityBasicType {
    createOpportunityData: (data: any) => void,
    getOpportunityData: () => void,
    deleteOpportunityData: (data: any) => void
}

const SavedOpportunityContext = createContext<SavedOpportunityContextType | undefined>(undefined)

export default SavedOpportunityContext