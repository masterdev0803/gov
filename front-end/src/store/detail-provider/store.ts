import { createStore } from "zustand-x";
import { DetailBasicContextType } from "./context";

export const DetailStore = createStore<DetailBasicContextType>(
    {
        opportunity: undefined,
        loading: false,
        error: undefined
    },
    {
        name: "detail_opportunity"
    }
)