import Stripe from 'stripe';
import * as Yup from 'yup';
import 'dotenv/config';
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

const calculateOrderAmount = (items) => {
    const total = items.reduce((acc, current) => {
        return  current.price * current.quantity + acc;
    }, 0);

    // os preços já estão em centavos no banco (ex.: 1317 = R$ 13,17)
    return total;
}

class CreatePaymentIntentController {
  async store(request, response) {
    const schema = Yup.object().shape({
      products: Yup.array()
        .required()
        .of(
            Yup.object().shape({
                id: Yup.number().required(),
                quantity: Yup.number().required(),
                price: Yup.number().required(),
            }),
        ),
    });

    try{
        schema.validateSync(request.body, { abortEarly: false });
    } catch (err) {
        return response.status(400).json({ error: err.errors });
    }

    const { products } = request.body;

    const amount = calculateOrderAmount(products);
    
    const paymentIntent = await stripe.paymentIntents.create({
        amount,
        currency: 'brl',
        // só cartão: remove o Link ("salvar minhas informações para checkout mais rápido")
        payment_method_types: ['card'],
    });

    response.json({
        clientSecret: paymentIntent.client_secret,
        dpmCheckerLink: `https://dashboard.stripe.com/settings/payment_methods/review?transaction_id=${paymentIntent.id}`,
    });
  }
}

export default new CreatePaymentIntentController();
