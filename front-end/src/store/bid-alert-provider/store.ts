import { createStore } from "zustand-x";
import { BidAlertBasicType } from "./context";

export const BidAlertStore = createStore<BidAlertBasicType>(
    {
        bidAlert: undefined,
        loading: false,
        error: undefined
    },
    {
        name: "bidAlert",
        persist: false
    }
)