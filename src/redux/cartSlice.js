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
          id: state.cartList.length + 1,
          productId,
          quantity: 1,
        });
      }
    },
    updateQuantity: (state, action) => {
      const { cartId, amount } = action.payload;
      console.log(cartId, amount);
      const item = state.cartList.find((c) => c.id === cartId);
      item.quantity = item.quantity + amount;
      if (item.quantity < 1) item.quantity = 1;
    },
    removeItem: (state, action) => {
      const cartId = action.payload;
      state.cartList = state.cartList.filter((c) => c.id !== cartId);
    },
  },
});
export const { addProductToCart, updateQuantity, removeItem } =
  cartSlice.actions;

export default cartSlice.reducer;
