import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

function Navbar() {

  const { cart } = useContext(CartContext);
  const navigate = useNavigate();

  return (

    <div className="flex justify-between items-center px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg">

      <h1
        className="text-2xl font-bold cursor-pointer hover:scale-105 transition"
        onClick={() => navigate("/")}
      >
        🍔 NutriTrack
      </h1>

      <div
        className="cursor-pointer bg-white text-green-600 px-4 py-2 rounded-full font-semibold shadow hover:scale-105 transition"
        onClick={() => navigate("/cart")}
      >
        🛒 Cart ({cart.length})
      </div>

    </div>

  );
}

export default Navbar;