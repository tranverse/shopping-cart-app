import { createSlice } from "@reduxjs/toolkit";

const carList = JSON.parse(localStorage.getItem("cart")) || [];
const cartSlice = createSlice({
  name: "cart",
  initialState: {
    cartList: carList,
  },
  reducers: {
    addProductToCart: (state, action) => {
      const productId = action.payload;
      const item = state.cartList.find((c) => c.productId === productId);
      if (item) {
        item.quantity += 1;
      } else {
        state.cartList.push({
          id: Date.now(),
          productId,
          quantity: 1,
        });
      }
    },
    updateQuantity: (state, action) => {
      const { cartItemId, amount } = action.payload;
      console.log(cartItemId, amount);
      const item = state.cartList.find((c) => c.id === cartItemId);
      item.quantity = item.quantity + amount;
      if (item.quantity < 1) item.quantity = 1;
    },
    removeItem: (state, action) => {
      const cartItemId = action.payload;
      state.cartList = state.cartList.filter((c) => c.id !== cartItemId);
    },
  },
});
export const { addProductToCart, updateQuantity, removeItem } =
  cartSlice.actions;

export default cartSlice.reducer;
