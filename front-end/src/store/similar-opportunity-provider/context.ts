import { Opportunity } from "@/lib/gsa/type";
import { createContext } from "react";
import { BasicContextType } from "../base-context-type";

export interface SimilarOpportunityBasicContextType extends BasicContextType {
    similarOpportunities: Opportunity[] | undefined,
}

export interface SimilarOpportunityContextType extends SimilarOpportunityBasicContextType {
    loadSimilarOpportunities: (naicsCode: number) => void
}

const SimilarOpportunityContext = createContext<SimilarOpportunityContextType | undefined>(undefined)

export default SimilarOpportunityContext