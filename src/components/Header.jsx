import React, { useEffect, useState } from "react";
import { FaShoppingCart } from "react-icons/fa";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
const Header = () => {
  const cartList = useSelector((state) => state.cart.cartList);
  const [animate, setAnimate] = useState(false);
  useEffect(() => {
    if (cartList.length === 0) return;
    setAnimate(true);
    const t = setTimeout(() => {
      setAnimate(false);
    }, 200);
    return () => clearTimeout(t);
  }, [cartList.length]);
  return (
    <div className="flex items-center p-6 bg-yellow-400 text-white mb-4">
      <div className="flex-1 text-center font-bold text-2xl  uppercase">
        Shopping cart app
      </div>
      <div className="px-4 relative">
        <Link to={"/cart"}>
          <FaShoppingCart className="text-3xl cursor-pointer" />
          <div
            className={`absolute bg-red-500 h-5 w-5 rounded-full flex items-center justify-center text-xs -top-2 right-0 
            ${animate ? "scale-125" : "scale-100"} transition-transform duration-200`}
          >
            {cartList.length}
          </div>
        </Link>
      </div>
    </div>
  );
};

export default Header;
