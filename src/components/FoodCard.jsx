import { useNavigate } from "react-router-dom";
import { useState } from "react";

function FoodCard({ food }) {

  const navigate = useNavigate();
  const [imgError, setImgError] = useState(false);

  if (!food) return null;

  return (

    <div
      onClick={() => navigate("/food", { state: food })}
      className="bg-white rounded-xl shadow-md overflow-hidden cursor-pointer 
      hover:scale-105 transition duration-300"
    >

      {/* 🔥 IMAGE FIX */}
      <div className="w-full h-40 bg-gray-200 flex items-center justify-center overflow-hidden">

        {!imgError ? (
          <img
            src={`${food.image}?auto=format&fit=crop&w=400&q=80`}
            alt={food.name}
            className="w-full h-full object-cover"
            loading="lazy"
            onError={() => setImgError(true)}
          />
        ) : (
          <span className="text-gray-500 text-sm">
            Image not available 🍽
          </span>
        )}

      </div>

      {/* 🔥 TEXT */}
      <div className="p-4 text-center">

        <h2 className="text-lg font-bold text-gray-800">
          {food.name}
        </h2>

        <p className="text-sm text-gray-500 mt-1">
          {food.type.toUpperCase()}
        </p>

      </div>

    </div>

  );
}

export default FoodCard;