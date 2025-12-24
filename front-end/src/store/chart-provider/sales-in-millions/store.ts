import { createStore } from "zustand-x";
import { SalesInMillionsBasicContextType } from "./context";

export const SalesInMillionsStore = createStore<SalesInMillionsBasicContextType>(
    {
        salesInMillions: undefined,
        loading: false,
        error: undefined
    },
    {
        name: "salesInMillions",
        persist: false
    }
)