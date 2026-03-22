import { useLocation, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";

function FoodDetails() {

  const { state } = useLocation();
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);

  // ❌ agar state hi nahi mila
  if (!state) {
    return <h2 className="text-center mt-10">No food selected</h2>;
  }

  // 🔥 CATEGORY CONFIG
  const customizationConfig = {

    burger: {
      bun: 120,
      patty: 150,
      mayo: 80,
      cheese: 70,
      veggies: 30
    },

    pizza: {
      base: 150,
      cheese: 100,
      sauce: 50,
      toppings: 80
    },

    pasta: {
      pasta: 200,
      sauce: 100,
      cheese: 60,
      veggies: 40
    },

    drink: {
      milk: 100,
      sugar: 50,
      flavor: 80,
      toppings: 40
    },

    dessert: {
      base: 200,
      sugar: 100,
      chocolate: 120,
      cream: 80
    }

  };

  // ✅ SAFE CONFIG
  const selectedConfig = customizationConfig[state.type] || {};

  // ✅ SAFE STATE
  const [ingredients, setIngredients] = useState(selectedConfig);

  // 🔥 TOGGLE FUNCTION
  const handleToggle = (item) => {
    setIngredients(prev => ({
      ...prev,
      [item]: prev[item] ? 0 : selectedConfig[item]
    }));
  };

  // ✅ SAFE CALCULATION
  const finalCalories = Object.values(ingredients || {}).reduce(
    (acc, val) => acc + val,
    0
  );

  // 🔥 ADD TO CART
  const handleAddToCart = () => {

    const updatedFood = {
      ...state,
      calories: finalCalories,
      ingredients
    };

    addToCart(updatedFood);
    navigate("/cart");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-100 flex justify-center items-center p-6">

      <div className="bg-white rounded-2xl shadow-2xl p-8 w-[400px]">

        <img
          src={state.image}
          alt={state.name}
          className="w-full h-56 object-cover rounded-xl"
        />

        <h1 className="text-3xl font-bold mt-4">{state.name}</h1>

        <p className="text-lg text-green-600 font-bold mt-2">
          🔥 Calories: {finalCalories}
        </p>

        {/* 🔥 CUSTOMIZATION */}
        {Object.keys(selectedConfig).length > 0 && (

          <div className="mt-5 space-y-3">

            <h2 className="font-semibold text-lg">Customize 🍽</h2>

            {Object.keys(selectedConfig).map(item => (

              <label
                key={item}
                className="flex justify-between bg-gray-100 p-2 rounded-lg"
              >

                <span>
                  {item} ({selectedConfig[item]} cal)
                </span>

                <input
                  type="checkbox"
                  checked={ingredients[item] !== 0}
                  onChange={() => handleToggle(item)}
                />

              </label>

            ))}

          </div>

        )}

        <button
          onClick={handleAddToCart}
          className="mt-6 w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white py-3 rounded-xl font-semibold hover:scale-105 transition"
        >
          Add to Cart 🛒
        </button>

      </div>

    </div>
  );
}

export default FoodDetails;