import { createStore } from "zustand-x";
import { SavedOpportunityBasicType } from "./context";

export const OpportunityStore = createStore<SavedOpportunityBasicType>(
    {
        opportunity: undefined,
        loading: false,
        error: undefined
    },
    {
        name: "opportunity",
        persist: false
    }
)