import React from "react";
import { useState } from "react";
import products from "../data/products";
import Header from "../components/Header";
import ProductItem from "../components/ProductItem";

const Product = () => {
  const [cartList, setCartList] = useState([]);
  const addProduct = (productId) => {
    setCartList((prev) => {
      const cartItem = cartList.find((c) => c.productId === productId);
      if (cartItem) {
        return prev.map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      } else {
        return [
          ...prev,
          {
            productId,
            quantity: 1,
          },
        ];
      }
    });
  };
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
