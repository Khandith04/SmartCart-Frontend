import { useEffect,useState } from "react";
import { useNavigate } from "react-router-dom";

import API from "../services/api";

function Cart(){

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

const removeFromCart=
async(id)=>{

try{

await API.delete(
`/cart/${id}`
);

getCartItems();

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

return(

<div className="cart-container">

<h1 className="cart-title">

🛒 My Cart

</h1>

{

cartItems.length===0

?

<div className="empty-cart">

<h2>

Cart Empty

</h2>

<p>

Add products from Collection

</p>

</div>

:

cartItems.map(
(item)=>(

<div
key={item.id}
className="cart-card"
>

<div className="product-details">

<h2>

{item.productName}

</h2>

<p>

Quantity :
{item.quantity}

</p>

<p>

₹ {item.price}

</p>

</div>

<button
className="remove-btn"

onClick={()=>

removeFromCart(
item.id
)

}

>

Remove

</button>

</div>

))

}

{

cartItems.length>0 &&

<div
className="checkout-box"
>

<h2>

Total : ₹ {total}

</h2>

<button
className="checkout-btn"

onClick={()=>

navigate(
"/checkout"
)

}

>

Proceed To Checkout

</button>

</div>

}

</div>

);

}

export default Cart;