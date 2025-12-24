import { Query, SearchResult } from "@/lib/gsa/type";
import { createContext } from "react";
import { BasicContextType } from "../base-context-type";

export interface GSAFilterBasicContextType extends BasicContextType {
    query: Query | undefined,
    gsaData: SearchResult | undefined,
}

export interface GSAFilterContextType extends GSAFilterBasicContextType {
    loadGSAFilter: (query: Query) => void
}

const GSAFilterContext = createContext<GSAFilterContextType | undefined>(undefined)

export default GSAFilterContext
