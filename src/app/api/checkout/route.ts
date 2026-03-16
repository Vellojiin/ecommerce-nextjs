import { NextResponse } from 'next/server';
import Stripe from 'stripe';

// Inicializamos Stripe con la llave secreta que pusimos en el .env
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2024-06-20', // Usa la versión actual de la API de Stripe
});

export async function POST(request: Request) {
  try {
    // 1. Recibimos qué hay en el carrito desde la página web
    const body = await request.json();
    const { items } = body;

    // 2. Transformamos nuestro 'carrito' al formato que exige Stripe
    const lineItems = items.map((item: any) => ({
      price_data: {
        currency: 'usd',
        product_data: {
          name: item.name,
          // images: [item.image],
        },
        // Stripe requiere que el precio esté en centavos (ej: $10.00 = 1000 centavos)
        unit_amount: Math.round(item.price * 100), 
      },
      quantity: item.quantity,
    }));

    // 3. Creamos la "Sesión de pago" en Stripe
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'], // Aceptamos tarjeta
      line_items: lineItems,          // Los productos convertidos
      mode: 'payment',                // Pago de una sola vez
      
      // ¿A dónde enviamos al usuario si paga con éxito o lo cancela?
      // (Luego crearemos estas pantallitas)
      success_url: `${request.headers.get('origin')}/success`,
      cancel_url: `${request.headers.get('origin')}/cart`,
    });

    // 4. Devolvemos la URL del cajero virtual de Stripe
    return NextResponse.json({ url: session.url });

  } catch (err: any) {
    console.error('Error al crear pago en Stripe:', err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
