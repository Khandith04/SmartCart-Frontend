import { useEffect,useState } from "react";
import { useNavigate } from "react-router-dom";

import API from "../services/api";

function PlaceOrder(){

const [cartItems,
setCartItems]

=useState([]);

const navigate=
useNavigate();

useEffect(()=>{

getCartItems();

},[]);

const getCartItems=
async()=>{

try{

const response=
await API.get(
"/cart"
);

setCartItems(
response.data
);

}
catch(error){

console.log(
error
);

}

};

let total=0;

cartItems.forEach(
(item)=>{

total +=
item.price *
item.quantity;

}
);

const placeOrder=
async()=>{

try{

await API.post(
"/orders",
{

customerName:
"Thara",

totalAmount:
total,

status:
"PLACED"

}
);

alert(
"Order Placed Successfully"
);

for(let item of cartItems){

await API.delete(
`/cart/${item.id}`
);

}

navigate(
"/orders"
);

}
catch(error){

console.log(
error
);

alert(
"Failed To Place Order"
);

}

};

return(

<div className="checkout-container">

<div className="checkout-card">

<h1>

Checkout

</h1>

<div className="order-summary">

{

cartItems.map(
(item)=>(

<div
key={item.id}
className="checkout-item"
>

<span>

{item.productName}

x

{item.quantity}

</span>

<span>

₹
{item.price *
item.quantity}

</span>

</div>

))

}

<hr/>

<h2>

Total : ₹ {total}

</h2>

</div>

<button
className="place-order-btn"
onClick={placeOrder}
>

Place Order

</button>

</div>

</div>

);

}

export default PlaceOrder;