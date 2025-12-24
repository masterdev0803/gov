import { createStore } from "zustand-x";
import { basicDetailBasicContextType } from "./context";

export const basicDetailStore = createStore<basicDetailBasicContextType>(
    {
        setting: undefined,
        loading: false,
        error: undefined
    },
    {
        name: "basicDetail",
        persist: false
    }
);

