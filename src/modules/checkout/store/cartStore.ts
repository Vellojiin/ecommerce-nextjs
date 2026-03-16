// Nota Mental: Este es el Estado Global del Carrito. 
// Funciona como una mini-base de datos temporal en el navegador del usuario.

import { create } from 'zustand';
import { Product } from '../../products/domain/Product';

// Definimos cómo luce un artículo en el carrito (El producto + la cantidad)
export interface CartItem extends Product {
  quantity: number;
}

// Definimos el contrato de nuestro carrito
interface CartState {
  items: CartItem[];
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
  getTotal: () => number;
}

// Creamos la tienda mágica con Zustand
export const useCartStore = create<CartState>((set, get) => ({
  items: [], // Inicialmente el carrito está vacío

  addItem: (product) => {
    const currentItems = get().items;
    const existingItem = currentItems.find((item) => item.id === product.id);

    if (existingItem) {
      // Si ya existe, le sumamos 1 a la cantidad
      set({
        items: currentItems.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        ),
      });
    } else {
      // Si no existe, lo ponemos con cantidad 1
      set({ items: [...currentItems, { ...product, quantity: 1 }] });
    }
  },

  removeItem: (productId) => {
    // Filtramos y dejamos todos menos el que queremos borrar
    set({ items: get().items.filter((item) => item.id !== productId) });
  },

  clearCart: () => set({ items: [] }),

  getTotal: () => {
    // Calculamos Precio * Cantidad de todo el carrito
    return get().items.reduce((total, item) => total + (item.price * item.quantity), 0);
  },
}));
