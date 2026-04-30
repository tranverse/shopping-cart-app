import React from "react";
import { HiPlusSm } from "react-icons/hi";
import { HiMinusSm } from "react-icons/hi";
import ProductImage from "../assets/product_image.svg";
const ProductItem = ({ product, addProduct }) => {
  const handleAddProduct = (productId) => {
    addProduct(productId);
  };
  return (
    <div
      className="px-2 py-4 boder border-amber-200 border bg-pink-50 flex flex-col gap-4 justify-center items-center
                     rounded-lg"
    >
      <div>
        <img src={ProductImage} alt="" className="w-50 h-50" />
      </div>
      <div className="text-center">
        <div className="font-semibold">{product.name}</div>
        <div>Price: {product.price}</div>
      </div>

      <div
        onClick={() => handleAddProduct(product.id)}
        className="flex border border-amber-400 bg-yellow-400 rounded-2xl justify-center items-center py-2 text-white
                    gap-2 font-semibold px-4 cursor-pointer hover:scale-105 transition-all"
      >
        <HiPlusSm className="text-xl" /> <span>Add to cart</span>
      </div>
    </div>
  );
};

export default ProductItem;
