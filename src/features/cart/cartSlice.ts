import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import cartItems, { type CartItem } from '../../constants/cartItems';

type CartState = {
  cartItems: CartItem[];
  amount: number;
  total: number;
};

const initialState: CartState = {
  cartItems,
  amount: 0,
  total: 0,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    increase: (state, action: PayloadAction<string>) => {
      const cartItem = state.cartItems.find((item) => item.id === action.payload);

      if (cartItem) {
        cartItem.amount += 1;
      }
    },
    decrease: (state, action: PayloadAction<string>) => {
      const cartItem = state.cartItems.find((item) => item.id === action.payload);

      if (!cartItem) {
        return;
      }

      cartItem.amount -= 1;

      if (cartItem.amount < 1) {
        state.cartItems = state.cartItems.filter((item) => item.id !== action.payload);
      }
    },
    removeItem: (state, action: PayloadAction<string>) => {
      state.cartItems = state.cartItems.filter((item) => item.id !== action.payload);
    },
    clearCart: (state) => {
      state.cartItems = [];
      state.amount = 0;
      state.total = 0;
    },
    calculateTotals: (state) => {
      const { amount, total } = state.cartItems.reduce(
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

      state.amount = amount;
      state.total = total;
    },
  },
});

export const { increase, decrease, removeItem, clearCart, calculateTotals } =
  cartSlice.actions;

export default cartSlice.reducer;
