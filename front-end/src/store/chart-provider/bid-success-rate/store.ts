import { createStore } from "zustand-x";
import { BidSuccessRateBasicContextType } from "./context";

export const BidSuccessRateStore = createStore<BidSuccessRateBasicContextType>(
    {
        bidSuccessRate: undefined,
        loading: false,
        error: undefined
    },
    {
        name: "bidSucessRate",
        persist: false
    }
)