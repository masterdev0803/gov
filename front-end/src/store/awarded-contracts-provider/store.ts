import { createStore } from "zustand-x";
import { AwardedContractsBasicContextType } from "./context";

export const AwardedContractsStore = createStore<AwardedContractsBasicContextType>(
    {
        awardedContracts: undefined,
        loading: false,
        error: undefined
    },
    {
        name: "awardedContracts",
        persist: false
    }
)