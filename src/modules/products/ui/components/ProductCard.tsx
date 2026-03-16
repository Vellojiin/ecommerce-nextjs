"use client"
import { useState } from 'react';
import { Product } from '@/src/modules/products/domain/Product';
import { useCartStore } from '@/src/modules/checkout/store/cartStore';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  // Estado para controlar si el modal está abierto o cerrado
  const [isModalOpen, setIsModalOpen] = useState(false);
  const addItem = useCartStore((state) => state.addItem);
  return (
    <>
      {/* 1. LA TARJETA NORMAL */}
      <div 
        className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all cursor-pointer transform hover:-translate-y-1"
        onClick={() => setIsModalOpen(true)} // ¡Aquí abrimos el modal al hacer clic en toda la tarjeta!
      >
        <img src={product.image} alt={product.name} className="w-full h-64 object-cover" />
        <div className="p-5">
          <h2 className="text-xl font-semibold text-gray-800 mb-2 truncate">{product.name}</h2>
          <p className="text-gray-600 text-sm mb-4 line-clamp-2">{product.description}</p>
          <div className="flex justify-between items-center">
            <span className="text-lg font-bold text-gray-900">${product.price}</span>
            <button className="bg-black text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors pointer-events-none">
              Ver detalles
            </button>
          </div>
        </div>
      </div>

      {/* 2. EL MODAL (Solo se renderiza si isModalOpen es true) */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-70 backdrop-blur-sm">
          {/* Contenedor principal del modal */}
          <div className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto flex flex-col md:flex-row shadow-2xl relative animate-in fade-in zoom-in duration-200">
            
            {/* Botón de cerrar (X) en la esquina superior */}
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 bg-gray-100 text-gray-600 hover:text-black hover:bg-gray-200 p-2 rounded-full transition-colors z-10"
            >
               ✕ 
            </button>

            {/* Imagen gigante a la izquierda */}
            <div className="w-full md:w-1/2 bg-gray-100">
              <img src={product.image} alt={product.name} className="w-full h-[400px] md:h-full object-cover" />
            </div>

            {/* Detalles a la derecha */}
            <div className="w-full md:w-1/2 p-8 flex flex-col justify-center">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">{product.name}</h2>
              <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                {product.description}
              </p>
              
              <div className="mb-6">
                <span className="text-sm text-gray-500 font-medium uppercase tracking-wider">Disponibilidad en almacén</span>
                <p className="text-gray-800 font-semibold">{product.stock} unidades</p>
              </div>

              <div className="flex items-center justify-between mt-auto pt-6 border-t border-gray-100">
                <span className="text-4xl font-bold text-gray-900">${product.price}</span>
                <button className="text-green-900"
                  onClick={() => {
                  addItem(product);
                  alert(`¡${product.name} añadido al carrito!`);
                }}
                
                >
                  Comprar ahora
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
