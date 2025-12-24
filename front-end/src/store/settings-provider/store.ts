import { createStore } from "zustand-x";
import { SettingsBasicContextType } from "./context";

export const SettingsStore = createStore<SettingsBasicContextType>(
    {
        settings: undefined,
        loading: false,
        error: undefined
    },
    {
        name: "settings",
        persist: true
    }
)