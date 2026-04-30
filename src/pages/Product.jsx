import React, { useEffect } from "react";
import { useState } from "react";
import products from "../data/products";
import Header from "../components/Header";
import ProductItem from "../components/ProductItem";
import { useDispatch, useSelector } from "react-redux";
import { addProductToCart } from "../redux/cartSlice";

const Product = () => {
  const cartList = useSelector((state) => state.cart.cartList);
  const dispatch = useDispatch();
  const addProduct = (productId) => {
    dispatch(addProductToCart(productId));
  };
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartList));
  }, [cartList]);
  return (
    <>
      <Header />
      <div className="grid grid-cols-4 gap-10 mx-40 my-20">
        {products.map((product, index) => (
          <ProductItem
            product={product}
            key={product.id}
            addProduct={addProduct}
          />
        ))}
      </div>
    </>
  );
};

export default Product;
