"use client"
import Link from 'next/link';
import axios from 'axios';
import { useState } from 'react';
import { useCartStore } from '../../modules/checkout/store/cartStore';

export default function CartPage() {
    const { items, removeItem, clearCart, getTotal } = useCartStore();
    const [isLoading, setIsLoading] = useState(false);

    const handleCheckout = async () => {
        try {
            setIsLoading(true);

            // Hacemos el POST con los items a la ruta que acabas de crear
            const response = await axios.post('/api/checkout', {
                items: items
            });

            // Stripe nos devuelve la URL de pago, ¡así que mandamos al usuario para allá!
            if (response.data.url) {
                window.location.href = response.data.url;
            }
        } catch (error) {
            console.error("Error al procesar el pago:", error);
            alert("Hubo un problema procesando el pago. Inténtalo de nuevo.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <main className="min-h-screen p-8 bg-gray-50 max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold mb-8 text-gray-900 border-b pb-4">Tu Carrito de Compras</h1>

            {items.length === 0 ? (
                <div className="text-center py-20">
                    <p className="text-2xl text-gray-500 mb-6">Tu carrito está vacío 🥺</p>
                    <Link href="/" className="bg-blue-600 text-white px-8 py-3 rounded-full font-bold hover:bg-blue-700 transition-colors">
                        Volver a la tienda
                    </Link>
                </div>
            ) : (
                <div className="bg-white rounded-2xl shadow-sm p-6">
                    <ul className="divide-y divide-gray-100">
                        {items.map((item) => (
                            <li key={item.id} className="py-6 flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-lg" />
                                    <div>
                                        <h3 className="font-semibold text-lg text-gray-800">{item.name}</h3>
                                        <p className="text-gray-500">Cantidad: {item.quantity}</p>
                                        <p className="text-blue-600 font-bold">${item.price}</p>
                                    </div>
                                </div>

                                <button
                                    onClick={() => removeItem(item.id)}
                                    className="text-red-500 font-medium hover:text-red-700 hover:bg-red-50 px-4 py-2 rounded-lg transition-colors"
                                >
                                    Eliminar
                                </button>
                            </li>
                        ))}
                    </ul>

                    <div className="mt-8 pt-8 border-t border-gray-100 flex flex-col items-end">
                        <div className="flex items-center gap-4 mb-6">
                            <span className="text-xl text-gray-600">Total a pagar:</span>
                            <span className="text-4xl font-black text-gray-900">${getTotal().toFixed(2)}</span>
                        </div>

                        <div className="flex gap-4 w-full sm:w-auto">
                            <button
                                onClick={clearCart}
                                className="px-6 py-3 border-2 border-gray-200 text-gray-600 font-bold rounded-xl hover:bg-gray-50 transition-colors w-full sm:w-auto"
                            >
                                Vaciar Carrito
                            </button>

                            <button
                                onClick={handleCheckout}
                                disabled={isLoading}
                                className="px-8 py-3 bg-black text-white font-bold rounded-xl hover:bg-gray-800 transition-colors shadow-lg hover:shadow-xl w-full sm:w-auto disabled:bg-gray-400 disabled:cursor-wait"
                            >
                                {isLoading ? 'Procesando...' : 'Proceder al Pago'}
                            </button>

                        </div>
                    </div>
                </div>
            )}
        </main>
    );
}
