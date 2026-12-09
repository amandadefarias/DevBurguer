import {
    PaymentElement,
    useStripe,
    useElements
} from '@stripe/react-stripe-js';
import { useState } from 'react';
import { toast } from 'react-toastify';
import { useLocation, useNavigate } from 'react-router-dom';
import { useCart } from '../../../hooks/cartContext';
import { api } from '../../../services/api';
import './styles.css';

export function CheckoutForm() {
    const stripe = useStripe();
    const elements = useElements();
    const navigate = useNavigate();
    const { cartProducts, clearCart } = useCart();
    const {
        state: { dpmCheckerLink }
    } = useLocation();

    const [message, setMessage] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!stripe || !elements) {
            console.error('Stripe or Elements not loaded yet.');
            return;
        }

        setIsLoading(true);

        const { error, paymentIntent } = await stripe.confirmPayment({
            elements,
            redirect: 'if_required',
        });

        if (error) {
            setMessage(error.message);
            toast.error(`Falha ao processar o pagamento: ${error.message}`);
        } else if (paymentIntent?.status === 'succeeded') {
            const products = cartProducts.map((product) => ({
                id: product.id,
                quantity: product.quantity,
                price: product.price,
            }));

            try {
                const products = cartProducts.map((product) => ({
                    id: product.id,
                    quantity: product.quantity,
                    price: product.price,
                }));
                const { status } = await api.post(
                    '/orders',
                    { products },
                    {
                        validateStatus: () => true,
                    },
                );

                if (status === 200 || status === 201) {
                    setTimeout(() => {
                        navigate(`/complete?payment_intent_client_secret=${paymentIntent.client_secret}`);
                        clearCart();
                    }, 2000);

                    clearCart();
                    toast.success('Pedido Realizado com Sucesso!');
                } else if (status === 409) {
                    toast.error('Falha ao realizar o seu pedido');
                } else {
                    throw new Error();
                }
            } catch (error) {
                toast.error('😭 Falha no Sistema! Tente novamente');
            }
        } else {
            navigate(`/complete?payment_intent_client_secret=${paymentIntent.client_secret}`);
        }

        setIsLoading(false);
    };

    const paymentElementOptions = {
        layout: 'tabs',
        // esconde o Link ("salvar minhas informações para checkout mais rápido")
        wallets: {
            link: 'never',
        },
    };

    return (
        <div className="container">
            <form id="payment-form" onSubmit={handleSubmit}>
                <PaymentElement id="payment-element" options={paymentElementOptions} />
                <button
                    disabled={isLoading || !stripe || !elements}
                    id="submit"
                    className="button"
                >
                    <span id="button-text">
                        {isLoading ? (
                            <div className="spinner" id="spinner"></div>
                        ) : (
                            'Pagar agora'
                        )}
                    </span>
                </button>
                {message && <div id="payment-message">{message}</div>}
            </form>

            <div id="dpm-annotation">
                <p>
                    Os métodos de pagamento disponíveis podem variar dependendo do país e do cartão utilizado.&nbsp;
                    <a 
                    href={dpmCheckerLink} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    id="dpm-integration-checker" >
                    
                    Ver métodos de pagamento disponíveis
                    </a>
                </p>
                
            </div>
        </div>
    )

}
