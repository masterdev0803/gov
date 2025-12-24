import { DetailOpportunity } from "@/lib/gsa/type";
import { createContext } from "react";
import { BasicContextType } from "../base-context-type";

export interface DetailBasicContextType extends BasicContextType {
    opportunity: DetailOpportunity | undefined
}

export interface DetailContextType extends DetailBasicContextType {
    loadOpportunity: (id: string) => void
}

const DetailContext = createContext<DetailContextType | undefined>(undefined)

export default DetailContext