import { createStore } from "zustand-x";
import { GSAFilterBasicContextType } from "./context";

export const GSAFilterStore = createStore<GSAFilterBasicContextType>(
    {
        query: undefined,
        gsaData: undefined,
        loading: false,
        error: undefined
    },
    {
        name: "gsaFilter",
        persist: {
            enabled: true,
            partialize: (state) => ({ query: state.query })
        }
    }
)