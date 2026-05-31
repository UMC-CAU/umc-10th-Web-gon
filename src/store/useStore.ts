import { create } from 'zustand';
import cartItemsData, { type CartItem } from '../constants/cartItems';

export interface StoreState {
  cartItems: CartItem[];
  amount: number;
  total: number;
  isOpen: boolean;
}

export interface StoreActions {
  increase: (id: string) => void;
  decrease: (id: string) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
  calculateTotals: () => void;
  openModal: () => void;
  closeModal: () => void;
}

type Store = StoreState & StoreActions;

const initialCartItems = cartItemsData.map((item) => ({ ...item }));

const useStore = create<Store>((set, get) => ({
  cartItems: initialCartItems,
  amount: 0,
  total: 0,
  isOpen: false,

  increase: (id) => {
    set((state) => ({
      cartItems: state.cartItems.map((item) =>
        item.id === id ? { ...item, amount: item.amount + 1 } : item,
      ),
    }));
  },

  decrease: (id) => {
    set((state) => ({
      cartItems: state.cartItems
        .map((item) => (item.id === id ? { ...item, amount: item.amount - 1 } : item))
        .filter((item) => item.amount >= 1),
    }));
  },

  removeItem: (id) => {
    set((state) => ({
      cartItems: state.cartItems.filter((item) => item.id !== id),
    }));
  },

  clearCart: () => {
    set({
      cartItems: [],
      amount: 0,
      total: 0,
    });
  },

  calculateTotals: () => {
    const { amount, total } = get().cartItems.reduce(
      (cartTotal, item) => {
        cartTotal.amount += item.amount;
        cartTotal.total += Number(item.price) * item.amount;

        return cartTotal;
      },
      {
        amount: 0,
        total: 0,
      },
    );

    set({ amount, total });
  },

  openModal: () => {
    set({ isOpen: true });
  },

  closeModal: () => {
    set({ isOpen: false });
  },
}));

export default useStore;
