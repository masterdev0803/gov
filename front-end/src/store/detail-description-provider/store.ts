import { createStore } from "zustand-x";
import { DetailDescriptionBasicContextType } from "./context";

export const DetailDescriptionStore = createStore<DetailDescriptionBasicContextType>(
    {
        description: undefined,
        loading: false,
        error: ""
    },
    {
        name: "detailDescription",
        persist: false
    }
)