import React, { useEffect, useState } from "react";
import ProductImage from "../assets/product_image.svg";
import { HiOutlinePlus } from "react-icons/hi2";
import { HiOutlineMinus } from "react-icons/hi2";
import { IoTrashOutline } from "react-icons/io5";
const CartItem = ({ item, updateQuantity, removeItem }) => {
  const [value, setValue] = useState(item.quantity);

  const handleUpdateQuantity = ({ cartItemId, amount }) => {
    updateQuantity({ cartItemId, amount });
  };
  const handleRemoveItem = (cartItemId) => {
    removeItem(cartItemId);
  };
  const handleChangeInput = ({ cartItemId, amount }) => {
    updateQuantity({ cartItemId, amount });
  };
  useEffect(() => {
    setValue(item.quantity);
  }, [item.quantity]);
  return (
    <div className="grid grid-cols-[2fr_1fr_1fr_1fr_1fr]  items-center  bg-gray-50 my-4 ">
      <div className="flex items-center gap-4">
        <img src={ProductImage} className="w-24 h-24" alt="" />
        <p>{item.product.name}</p>
      </div>
      <div className="text-center">
        <p>{item.product.price}</p>
      </div>
      <div className="flex justify-center">
        <div className="inline-flex border border-gray-300 items-center ">
          <div
            className="px-1"
            onClick={() =>
              handleUpdateQuantity({ cartItemId: item.id, amount: -1 })
            }
          >
            <HiOutlineMinus className="cursor-pointer" />
          </div>
          <input
            min={1}
            type="number"
            value={value}
            className="w-10 outline-none border-l border-r border-gray-300 text-center"
            onChange={(e) => setValue(e.target.value)}
            onBlur={(e) => {
              const finalValue = Math.max(Number(e.target.value), 1);
              setValue(finalValue);
              handleChangeInput({
                cartItemId: item.id,
                amount: finalValue - item.quantity,
              });
            }}
            onKeyDown={(e) => {
              if (["e", "E", "-", "+"].includes(e.key)) {
                e.preventDefault();
              }
            }}
          />
          <div
            className="px-1"
            onClick={() =>
              handleUpdateQuantity({ cartItemId: item.id, amount: 1 })
            }
          >
            <HiOutlinePlus className="cursor-pointer" />
          </div>
        </div>
      </div>

      <div
        className="flex justify-center"
        onClick={() => handleRemoveItem(item.id)}
      >
        <IoTrashOutline className="text-red-500 cursor-pointer hover:scale-105" />
      </div>
      <div className="text-center">{item.quantity * item.product.price}</div>
    </div>
  );
};

export default CartItem;
