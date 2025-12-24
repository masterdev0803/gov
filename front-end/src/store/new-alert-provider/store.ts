import { createStore } from "zustand-x";
import { NewAlertBasicType } from "./context";

export const NewAlertStore = createStore<NewAlertBasicType>(
    {
        newAlert: undefined,
        loading: false,
        error: undefined
    },
    {
        name: "newAlert",
        persist: false
    }
)