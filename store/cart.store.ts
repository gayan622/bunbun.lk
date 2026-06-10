import { create } from 'zustand';
import { CartItem } from '@/types/index';

interface CartState {
  cart: CartItem[];
  addItem: (item: CartItem) => void;
  removeFromCart: (menu_item_id: number) => void;
  clearCart: () => void;
  checkout: (customerData: any) => Promise<void>;
}

export const useCartStore = create<CartState>((set, get) => ({
  cart: [],

  addItem: (newItem) => set((state) => {
    const existingItem = state.cart.find((i) => i.menu_item_id === newItem.menu_item_id);
    
    if (existingItem) {
      // If exists, increment quantity
      return {
        cart: state.cart.map((i) =>
          i.menu_item_id === newItem.menu_item_id
            ? { ...i, quantity: i.quantity + newItem.quantity }
            : i
        ),
      };
    }
    // If new, add to array
    return { cart: [...state.cart, newItem] };
  }),

  removeFromCart: (menu_item_id) => set((state) => ({ 
    cart: state.cart.filter((i) => i.menu_item_id !== menu_item_id) 
  })),

  clearCart: () => set({ cart: [] }),

  checkout: async (customerData) => {
    const { cart } = get();
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items: cart, ...customerData }),
    });
    
    if (!res.ok) throw new Error("Checkout failed");
    set({ cart: [] }); 
  }
}));