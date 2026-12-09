import { Elements } from '@stripe/react-stripe-js';
import { useLocation } from 'react-router-dom';

import { CheckoutForm } from '../../components/Stripe/CheckoutForm';
import stripePromise from '../../config/stripeConfig';

export function Checkout() {
    const { state } = useLocation();
    const clientSecret = state?.clientSecret;

    if (!clientSecret) {
        return <p>Erro ao carregar o pagamento. Volte ao carrinho e tente novamente.</p>;
    }

    return (
        <Elements stripe={stripePromise} options={{ clientSecret }}>
            <CheckoutForm />
        </Elements>
    );
}