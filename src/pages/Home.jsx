import { useState } from "react";
import FoodCard from "../components/FoodCard";

function Home(){

const [search,setSearch] = useState("");
const [category,setCategory] = useState("all");

// 🔥 IMAGE FIX FUNCTION (MAIN FIX)
const fixImage = (url) => url + "?auto=format&fit=crop&w=600&q=80";

const foods = [

  // 🍔 BURGER
  { name:"Cheese Burger", type:"burger", image:fixImage("https://images.unsplash.com/photo-1550547660-d9450f859349") },
  { name:"Veg Burger", type:"burger", image:fixImage("https://images.unsplash.com/photo-1568901346375-23c9450c58cd") },
  { name:"Chicken Burger", type:"burger", image:fixImage("https://images.unsplash.com/photo-1606755962773-d324e0a13086") },
  { name:"Double Burger", type:"burger", image:fixImage("https://images.unsplash.com/photo-1550317138-10000687a72b") },
  { name:"BBQ Burger", type:"burger", image:fixImage("https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5") },
  { name:"Spicy Burger", type:"burger", image:fixImage("https://images.unsplash.com/photo-1606755456206-b25206cde27e") },
  { name:"Paneer Burger", type:"burger", image:fixImage("https://images.unsplash.com/photo-1600891964092-4316c288032e") },
  { name:"Aloo Tikki Burger", type:"burger", image:fixImage("https://images.unsplash.com/photo-1571091718767-18b5b1457add") },
  { name:"Crispy Burger", type:"burger", image:fixImage("https://images.unsplash.com/photo-1586190848861-99aa4a171e90") },
  { name:"Classic Burger", type:"burger", image:fixImage("https://images.unsplash.com/photo-1553979459-d2229ba7433b") },

  // 🍕 PIZZA
  { name:"Margherita Pizza", type:"pizza", image:fixImage("https://images.unsplash.com/photo-1600891964599-f61ba0e24092") },
  { name:"Pepperoni Pizza", type:"pizza", image:fixImage("https://images.unsplash.com/photo-1548365328-5b8495d2e0b1") },
  { name:"Cheese Pizza", type:"pizza", image:fixImage("https://images.unsplash.com/photo-1593560708920-61dd98c46a4e") },
  { name:"Veg Pizza", type:"pizza", image:fixImage("https://images.unsplash.com/photo-1513104890138-7c749659a591") },
  { name:"Farmhouse Pizza", type:"pizza", image:fixImage("https://images.unsplash.com/photo-1594007654729-407eedc4be65") },
  { name:"BBQ Pizza", type:"pizza", image:fixImage("https://images.unsplash.com/photo-1603079842474-9e3f3d0c2e4f") },
  { name:"Paneer Pizza", type:"pizza", image:fixImage("https://images.unsplash.com/photo-1574071318508-1cdbab80d002") },
  { name:"Corn Pizza", type:"pizza", image:fixImage("https://images.unsplash.com/photo-1565299624946-b28f40a0ae38") },
  { name:"Mushroom Pizza", type:"pizza", image:fixImage("https://images.unsplash.com/photo-1593560704563-f176a2eb61db") },
  { name:"Italian Pizza", type:"pizza", image:fixImage("https://images.unsplash.com/photo-1585238342024-78d387f4a707") },

  // 🍝 PASTA
  { name:"White Pasta", type:"pasta", image:fixImage("https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb") },
  { name:"Red Pasta", type:"pasta", image:fixImage("https://images.unsplash.com/photo-1589307004396-1c6c5d8b0a1b") },
  { name:"Penne Pasta", type:"pasta", image:fixImage("https://images.unsplash.com/photo-1543339308-43e59d6b73a6") },
  { name:"Spaghetti", type:"pasta", image:fixImage("https://images.unsplash.com/photo-1589308078055-eb1c7a4ef3c2") },
  { name:"Mac & Cheese", type:"pasta", image:fixImage("https://images.unsplash.com/photo-1604908176997-4316c288032e") },
  { name:"Veg Pasta", type:"pasta", image:fixImage("https://images.unsplash.com/photo-1589302168068-964664d93dc0") },
  { name:"Chicken Pasta", type:"pasta", image:fixImage("https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9") },
  { name:"Lasagna", type:"pasta", image:fixImage("https://images.unsplash.com/photo-1619895092538-128341789043") },
  { name:"Cheesy Pasta", type:"pasta", image:fixImage("https://images.unsplash.com/photo-1598866594230-a7c12756260f") },
  { name:"Italian Pasta", type:"pasta", image:fixImage("https://images.unsplash.com/photo-1588013273468-315fd88ea34c") },

  // 🥤 DRINKS
  { name:"Chocolate Shake", type:"drink", image:fixImage("https://images.unsplash.com/photo-1577805947697-89e18249d767") },
  { name:"Strawberry Shake", type:"drink", image:fixImage("https://images.unsplash.com/photo-1589712235279-5b0f4e1c1d9d") },
  { name:"Cold Coffee", type:"drink", image:fixImage("https://images.unsplash.com/photo-1498804103079-a6351b050096") },
  { name:"Mango Shake", type:"drink", image:fixImage("https://images.unsplash.com/photo-1625944525533-473f1e0b4b8d") },
  { name:"Banana Shake", type:"drink", image:fixImage("https://images.unsplash.com/photo-1589712235279-5b0f4e1c1d9d") },
  { name:"Oreo Shake", type:"drink", image:fixImage("https://images.unsplash.com/photo-1598514982901-1fdbb8e0f2b6") },
  { name:"Vanilla Shake", type:"drink", image:fixImage("https://images.unsplash.com/photo-1625944525903-2f4e2f7f0e9b") },
  { name:"Smoothie", type:"drink", image:fixImage("https://images.unsplash.com/photo-1505253716362-afaea1d3d1af") },
  { name:"Protein Shake", type:"drink", image:fixImage("https://images.unsplash.com/photo-1582719478250-c89cae4dc85b") },
  { name:"Fruit Juice", type:"drink", image:fixImage("https://images.unsplash.com/photo-1502741338009-cac2772e18bc") },

  // 🍩 DESSERT
  { name:"Donut", type:"dessert", image:fixImage("https://images.unsplash.com/photo-1551024601-bec78aea704b") },
  { name:"Cupcake", type:"dessert", image:fixImage("https://images.unsplash.com/photo-1486427944299-d1955d23e34d") },
  { name:"Brownie", type:"dessert", image:fixImage("https://images.unsplash.com/photo-1606313564200-e75d5e30476c") },
  { name:"Ice Cream", type:"dessert", image:fixImage("https://images.unsplash.com/photo-1563805042-7684c019e1cb") },
  { name:"Waffles", type:"dessert", image:fixImage("https://images.unsplash.com/photo-1562376552-0d160a2f238d") },
  { name:"Pancakes", type:"dessert", image:fixImage("https://images.unsplash.com/photo-1587735243615-c03f25aaff15") },
  { name:"Cheesecake", type:"dessert", image:fixImage("https://images.unsplash.com/photo-1551024506-0bccd828d307") },
  { name:"Chocolate Cake", type:"dessert", image:fixImage("https://images.unsplash.com/photo-1578985545062-69928b1d9587") },
  { name:"Macarons", type:"dessert", image:fixImage("https://images.unsplash.com/photo-1551024601-bec78aea704b") },
  { name:"Cookies", type:"dessert", image:fixImage("https://images.unsplash.com/photo-1499636136210-6f4ee915583e") }

];

// 🔥 FILTER
const filteredFoods = foods.filter(food =>
  (category === "all" || food.type === category) &&
  food.name.toLowerCase().includes(search.toLowerCase())
);


return(

<div className="min-h-screen bg-gradient-to-br from-green-100 via-white to-blue-100 p-8 overflow-x-hidden">

<h1 className="text-5xl font-extrabold text-center mb-10 bg-gradient-to-r from-green-500 to-blue-500 bg-clip-text text-transparent">
🍔 Smart Food Experience
</h1>

<div className="flex justify-center mb-6">
<input
type="text"
placeholder="Search delicious food..."
className="w-96 p-3 rounded-full border shadow-lg focus:outline-none focus:ring-2 focus:ring-green-400"
value={search}
onChange={(e)=>setSearch(e.target.value)}
/>
</div>

<div className="flex justify-center gap-4 mb-10 flex-wrap">
{["all","burger","pizza","pasta","drink","dessert"].map(cat => (
<button
key={cat}
onClick={()=>setCategory(cat)}
className={`px-5 py-2 rounded-full font-semibold transition 
${category===cat 
? "bg-green-500 text-white shadow-lg scale-105"
: "bg-white text-gray-700 hover:bg-green-100"
}`}
>
{cat.toUpperCase()}
</button>
))}
</div>

<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
{filteredFoods.map((food,index)=>(
<FoodCard key={index} food={food}/>
))}
</div>

</div>

)

}

export default Home;