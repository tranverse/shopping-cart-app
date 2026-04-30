import React from "react";
import { FaShoppingCart } from "react-icons/fa";
import { Link } from "react-router-dom";
const Header = () => {
  return (
    <div className="flex items-center p-6 bg-yellow-400 text-white mb-4">
      <div className="flex-1 text-center font-bold text-2xl  uppercase">
        Shopping cart app
      </div>
      <div className="px-4">
        <Link to={"/cart"}>
          <FaShoppingCart className="text-3xl cursor-pointer" />
        </Link>
      </div>
    </div>
  );
};

export default Header;
