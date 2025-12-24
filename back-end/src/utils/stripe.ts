import Stripe from "stripe";
import paymentConfig from "../../config/payment";
import { env } from "process";

const stripeSecretKey = paymentConfig({ env }).stripeSecretKey
const stripe = new Stripe(stripeSecretKey, {
    apiVersion: '2025-02-24.acacia',
    typescript: true
})

export default stripe

export type Plan = {
    id: string;
    name: string;
    description: string;
    price: number;
    currency: string;
    interval: 'month';
    features: string[];
};

export type CheckoutSessionResponse = {
    clientSecret: string;
    sessionId: string;
};