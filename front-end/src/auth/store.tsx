import { createStore } from "zustand-x";
import { AuthBasicContextType } from "./context";

export const AuthStore = createStore<AuthBasicContextType>(
    {
        auth: undefined,
        loading: false,
        error: undefined
    },
    {
        name: "auth",
        persist: false
    }
)