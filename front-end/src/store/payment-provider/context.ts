import { createContext } from "react";
import { BasicContextType } from "../base-context-type";

export interface Plan {
    "id": string,
    "object": string,
    "active": true,
    "aggregate_usage": string | null,
    "amount": number,
    "amount_decimal": string,
    "billing_scheme": string,
    "created": number,
    "currency": string,
    "interval": string,
    "interval_count": number,
    "livemode": boolean,
    "metadata": string | null,
    "meter": string | null,
    "nickname": string | null,
    "product": string,
    "tiers_mode": string | null,
    "transform_usage": string | null,
    "trial_period_days": string | null,
    "usage_type": string,
}

export interface Plans {
    plans: {
        object: string,
        data: Plan[],
        has_more: boolean,
        url: string
    }
}

export interface PaymentBasicContextType extends BasicContextType {
    plans: Plans | undefined,
}

export interface PaymentContextType extends PaymentBasicContextType {
    createPlan: (id: string) => void,
    loadPlans: () => void,
    fetchStripeSecret: (planId: string) => Promise<any>
}

const PaymentContext = createContext<PaymentContextType | undefined>(undefined)

export default PaymentContext