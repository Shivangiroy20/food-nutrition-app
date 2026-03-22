import { useNavigate } from "react-router-dom";

function Success(){

const navigate = useNavigate();

return(

<div className="min-h-screen flex flex-col justify-center items-center bg-green-100">

<h1 className="text-4xl font-bold text-green-600 mb-4">
🎉 Order Placed Successfully!
</h1>

<p className="mb-6 text-lg">
Your food is on the way 🚀
</p>

<button
onClick={()=>navigate("/")}
className="bg-green-500 text-white px-6 py-2 rounded-lg"
>
Go to Home
</button>

</div>

)

}

export default Success;