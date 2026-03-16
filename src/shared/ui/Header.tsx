"use client"
import Link from 'next/link';
import { useCartStore } from '../../modules/checkout/store/cartStore';

export function Header() {
  // Aquí Zustand hace su magia: lee el estado global y "escucha" los cambios.
  // Si añades algo en la tarjeta, esto se actualiza solo en tiempo real.
  const items = useCartStore((state) => state.items);
  
  // Calculamos cuántos artículos hay en total (sumando cantidades)
  const totalItems = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <header className="fixed top-0 w-full bg-white/80 backdrop-blur-md shadow-sm z-40 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 p-4 flex justify-between items-center">
        
        {/* Logo / Título */}
        <Link href="/" className="text-2xl font-black tracking-tighter text-gray-900">
          HEXA<span className="text-blue-600">STORE</span>
        </Link>

        {/* El carrito */}
        <Link href="/cart" className="relative flex Items-center cursor-pointer bg-gray-100 hover:bg-gray-200 p-2 px-4 rounded-full transition-colors">
          <span className="font-semibold text-gray-800">🛒 Carrito</span>
          
          {totalItems > 0 && (
            <div className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs font-bold w-6 h-6 flex items-center justify-center rounded-full animate-bounce">
              {totalItems}
            </div>
          )}
        </Link>

      </div>
    </header>
  );
}
