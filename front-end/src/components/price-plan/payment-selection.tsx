import { loadStripe } from '@stripe/stripe-js';
import { EmbeddedCheckoutProvider, EmbeddedCheckout } from '@stripe/react-stripe-js';
import { useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { Box } from '@mui/material';
import { usePayment } from '@/store/payment-provider/hooks';

const stripePromise = loadStripe('pk_test_51Rf8FCQ8zXL2DoQOwnc48I8YXgSEz2D9mwL6Bt8ESMcv8u8qea3UJyK6HRqWbrWLW7Kvu2tkza5fnK3DzcENoky200aNJ6q0Ra');

export const PaymentSelectionForm = () => {
    const { id: planId } = useParams<{ id: string }>();
    const { fetchStripeSecret } = usePayment();

    const fetchClientSecret = useCallback(async () => {
        if (planId) {
            return await fetchStripeSecret(planId)
        }
    }, [planId, fetchStripeSecret]);

    const options = { fetchClientSecret };

    return (
        <Box justifyContent="center" alignItems="center" padding={1} sx={{ width: "100%" }}>
            <div id="checkout" style={{ width: "100%" }}>
                <EmbeddedCheckoutProvider
                    stripe={stripePromise}
                    options={options}
                >
                    <EmbeddedCheckout />
                </EmbeddedCheckoutProvider>
            </div>
        </Box>
    );
};