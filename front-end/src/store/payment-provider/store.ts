import { createStore } from "zustand-x";
import { PaymentBasicContextType } from "./context";

export const PaymentStore = createStore<PaymentBasicContextType>(
    {
        plans: undefined,
        loading: false,
        error: undefined
    },
    {
        name: "payment",
        persist: false
    }
)