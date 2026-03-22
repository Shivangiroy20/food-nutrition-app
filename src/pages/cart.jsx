import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

function Cart(){

const { cart, removeFromCart, addToCart, decreaseQty } = useContext(CartContext);
const navigate = useNavigate();

// 🔥 TOTAL
const totalCalories = cart.reduce(
(acc,item)=> acc + item.calories * item.quantity, 0
);

const totalProtein = cart.reduce(
(acc,item)=> acc + item.protein * item.quantity, 0
);

const totalItems = cart.reduce(
(acc,item)=> acc + item.quantity, 0
);

// 🔥 EMPTY CART
if(cart.length === 0){
return(
<div className="min-h-screen flex flex-col justify-center items-center bg-gray-100">

<h1 className="text-3xl font-bold mb-4">🛒 Cart is Empty</h1>

<button
onClick={()=>navigate("/")}
className="bg-green-500 text-white px-6 py-2 rounded-lg"
>
Browse Food 🍔
</button>

</div>
)
}

return(

<div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-100 p-10">

<h1 className="text-4xl font-bold text-center mb-10">
🛒 Your Cart
</h1>

{/* ITEMS */}
<div className="grid gap-6">

{cart.map((item,index)=>(

<div
key={index}
className="bg-white rounded-xl shadow-lg p-5 flex justify-between items-center hover:scale-105 transition"
>

<div className="flex items-center gap-5">

<img
src={item.image}
className="w-24 h-24 object-cover rounded-lg"
/>

<div>

<h2 className="text-xl font-bold">{item.name}</h2>

<p className="text-gray-600">🔥 {item.calories} cal</p>
<p className="text-gray-600">💪 {item.protein}g protein</p>

</div>

</div>

{/* BUTTONS */}
<div className="flex items-center gap-3">

<button
onClick={()=>decreaseQty(item.name)}
className="bg-yellow-500 text-white px-3 py-1 rounded-lg active:scale-95"
>
➖
</button>

<span className="font-bold text-lg">
{item.quantity}
</span>

<button
onClick={()=>addToCart(item)}
className="bg-green-500 text-white px-3 py-1 rounded-lg active:scale-95"
>
➕
</button>

<button
onClick={()=>removeFromCart(item.name)}
className="bg-red-500 text-white px-3 py-1 rounded-lg"
>
❌
</button>

</div>

</div>

))}

</div>

{/* SUMMARY */}
<div className="mt-10 bg-white p-6 rounded-xl shadow-lg">

<h2 className="text-2xl font-bold mb-4">Order Summary</h2>

<p className="text-lg">Items: {totalItems}</p>
<p className="text-lg">🔥 Calories: {totalCalories}</p>
<p className="text-lg">💪 Protein: {totalProtein}g</p>

{/* 🔥 FIXED BUTTON */}
<button
onClick={()=>navigate("/checkout")}
className="mt-6 w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white py-3 rounded-xl font-semibold hover:scale-105 transition"
>
Proceed to Checkout 🚀
</button>

</div>

</div>

)

}

export default Cart;