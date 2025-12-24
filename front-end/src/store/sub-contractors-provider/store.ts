import { createStore } from "zustand-x";
import { SubContractorsBasicContextType } from "./context";

export const SubContractorsStore = createStore<SubContractorsBasicContextType>(
    {
        subContractors: undefined,
        loading: false,
        error: undefined
    },
    {
        name: "subContractors",
        persist: false
    }
)