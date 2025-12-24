import { createStore } from "zustand-x";
import { SimilarOpportunityBasicContextType } from "./context";

export const SimilarOpportunityStore = createStore<SimilarOpportunityBasicContextType>(
    {
        similarOpportunities: undefined,
        loading: false,
        error: undefined
    },
    {
        name: "similarOpportunity",
        persist: false
    }
)