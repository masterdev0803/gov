
import stripe from '../../../utils/stripe';
import paymentConfig from "../../../../config/payment";
import { env } from "process";

const returnURL = paymentConfig({ env }).returnURL

export default () => ({
    async createCustomer(email) {
        return await stripe.customers.create({ email })
    },
    async searchCustomer(email) {
        return await stripe.customers.search({
            query: `email:\'${email}\'`,
        })
    },
    async createSubscription(customerId: string, planId: string) {
        return await stripe.subscriptions.create({
            customer: customerId,
            items: [
                {
                    plan: planId
                }
            ]
        })
    },
    async createCheckoutSession({ planId, email, userId }) {
        try {
            const session = await stripe.checkout.sessions.create({
                payment_method_types: ['card'],
                line_items: [{ price: planId, quantity: 1 }],
                mode: 'subscription',
                ui_mode: 'embedded',
                customer_email: email,
                metadata: { userId },
                return_url: returnURL
            });

            if (!session.client_secret) {
                throw new Error("Stripe session creation failed");
            }

            return { clientSecret: session.client_secret };
        } catch (error) {
            throw error;
        }
    },
    async getPlans() {
        return await stripe.plans.list({
            limit: 3,
        });
    }
});
