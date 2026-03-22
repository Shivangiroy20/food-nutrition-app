import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

function Checkout(){

const { cart } = useContext(CartContext);
const navigate = useNavigate();

// TOTAL
const totalCalories = cart.reduce(
(acc,item)=> acc + item.calories * item.quantity, 0
);

const totalProtein = cart.reduce(
(acc,item)=> acc + item.protein * item.quantity, 0
);

const totalItems = cart.reduce(
(acc,item)=> acc + item.quantity, 0
);

return(

<div className="min-h-screen bg-gray-100 flex justify-center items-center">

<div className="bg-white p-8 rounded-xl shadow-xl w-[400px]">

<h1 className="text-2xl font-bold mb-6 text-center">
Checkout 🧾
</h1>

<p>Items: {totalItems}</p>
<p>Calories: {totalCalories}</p>
<p>Protein: {totalProtein}g</p>

<button
onClick={()=>navigate("/success")}
className="mt-6 w-full bg-green-500 text-white py-3 rounded-lg"
>
Place Order 🚀
</button>

</div>

</div>

)

}

export default Checkout;