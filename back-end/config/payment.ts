export default ({ env }) => (
    {
        stripeSecretKey: env.STRIPE_SECRET_KEY || '',
        returnURL: env.FRONTEND_URL ? `${env.FRONTEND_URL}/dashboard/price-plan/checkout?session_id={CHECKOUT_SESSION_ID}` : 'http://localhost:5174/dashboard/price-plan/checkout?session_id={CHECKOUT_SESSION_ID}'
    }
)