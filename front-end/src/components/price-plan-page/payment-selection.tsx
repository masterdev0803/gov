import { loadStripe } from '@stripe/stripe-js';
import { EmbeddedCheckoutProvider, EmbeddedCheckout } from '@stripe/react-stripe-js';
import { useCallback, useState } from 'react';
import { postData } from '@/api/axiosInstance';
import { useParams } from 'react-router-dom';
import { Box, CircularProgress, Typography, Button } from '@mui/material';

const stripePromise = loadStripe('pk_test_51Rf8FCQ8zXL2DoQOwnc48I8YXgSEz2D9mwL6Bt8ESMcv8u8qea3UJyK6HRqWbrWLW7Kvu2tkza5fnK3DzcENoky200aNJ6q0Ra');

const PaymentSelectionForm = () => {
    const { id: planId } = useParams<{ id: string }>();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [, setRetryCount] = useState(0);

    const fetchClientSecret = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);

            const response = await postData<{ clientSecret: string }>(
                "/payments/create-checkout-session",
                { planId }
            );

            if (!response?.data?.data?.clientSecret) {
                throw new Error('Invalid response from server: missing clientSecret');
            }

            return response.data.data.clientSecret;
        } catch (err) {
            setError('Failed to initialize payment. Please try again later.');
            throw err;
        } finally {
            setLoading(false);
        }
    }, [planId]);

    const handleRetry = () => {
        setRetryCount(prev => prev + 1);
        setError(null);
    };

    const options = { fetchClientSecret };

    return (
        <Box sx={{ p: 3, minWidth: '100%', margin: '0 auto', minHeight: '400px' }}>

            {error && (
                <Box sx={{ textAlign: 'center', mb: 3 }}>
                    <Typography color="error" variant="h6" gutterBottom>
                        {error}
                    </Typography>
                    <Button
                        variant="contained"
                        onClick={handleRetry}
                        sx={{ mt: 2 }}
                    >
                        Try Again
                    </Button>
                </Box>
            )}

            <Box sx={{ position: 'relative', minHeight: 400, width: '101%', alignItems: 'center' }}>
                {loading && (
                    <Box sx={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        backgroundColor: 'rgba(255,255,255,0.7)',
                        zIndex: 1
                    }}>
                        <CircularProgress />
                        <Typography sx={{ ml: 2 }}>Loading payment form...</Typography>
                    </Box>
                )}

                <div id="checkout">
                    <EmbeddedCheckoutProvider
                        stripe={stripePromise}
                        options={options}
                    >
                        <EmbeddedCheckout />
                    </EmbeddedCheckoutProvider>
                </div>
            </Box>
        </Box>
    );
};

export default PaymentSelectionForm;