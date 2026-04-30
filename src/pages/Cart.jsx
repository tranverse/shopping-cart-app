import React from "react";
import Header from "../components/Header";
import { useDispatch, useSelector } from "react-redux";
import products from "../data/products";
import CartItem from "../components/CartItem";
import { removeItem, updateQuantity } from "../redux/cartSlice";
const Cart = () => {
  const dispatch = useDispatch();
  const cartList = useSelector((state) => state.cart.cartList);
  const cartWithProduct = cartList.map((item, index) => {
    const product = products.find((p) => p.id === item.productId);

    return { ...item, product };
  });
  const handleUpdateQuantity = ({ cartId, amount }) => {
    dispatch(updateQuantity({ cartId, amount }));
  };
  const handleRemoveItem = (cartId) => {
    dispatch(removeItem(cartId));
  };
  return (
    <>
      <Header />
      <div className="my-10 mx-40">
        <div>
          <div className="grid grid-cols-[2fr_1fr_1fr_1fr_1fr] font-bold  py-2  text-center">
            <p className="text-start">Product</p>
            <p>Price</p>
            <p>Quantity</p>
            <p>Action</p>
            <p>Total</p>
          </div>
          <div>
            {cartWithProduct.map((item, index) => (
              <CartItem
                item={item}
                key={index}
                updateQuantity={handleUpdateQuantity}
                removeItem={handleRemoveItem}
              />
            ))}
          </div>
        </div>
        <div className="flex ">
          <div>
            <p>Total items: {cartWithProduct.length}</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Cart;
