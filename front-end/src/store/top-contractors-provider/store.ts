import { createStore } from "zustand-x";
import { TopContractorsBasicContextType } from "./context";

export const TopContractorsStore = createStore<TopContractorsBasicContextType>(
    {
        topContractors: undefined,
        loading: false,
        error: undefined
    },
    {
        name: "topContractors",
        persist: false
    }
)