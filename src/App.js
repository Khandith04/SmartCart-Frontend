import { Routes, Route, Link } from "react-router-dom";
import { useEffect,useState } from "react";

import API from "./services/api";

import Home from "./pages/Home";
import Collection from "./pages/Collection";
import Cart from "./pages/Cart";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import PlaceOrder from "./pages/PlaceOrder";
import Orders from "./pages/Orders";

import ProtectedRoute from "./components/ProtectedRoute";

function App(){

const [cartItems,
setCartItems]

=useState([]);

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

console.log(error);

}

};

useEffect(()=>{

getCartItems();

const interval=
setInterval(()=>{

getCartItems();

},500);

return()=>{

clearInterval(
interval
);

};

},[]);

const totalItems=

cartItems.reduce(

(total,item)=>

total + item.quantity,

0

);

return(

<div>

<nav className="navbar">

<div className="logo">

SmartCart

</div>

<div className="nav-links">

<Link to="/">
Home
</Link>

<Link to="/collection">
Collection
</Link>

<Link to="/cart">
Cart ({totalItems})
</Link>

<Link to="/about">
About
</Link>

<Link to="/contact">
Contact
</Link>

<Link to="/login">
Login
</Link>

</div>

</nav>

<Routes>

<Route
path="/"
element={<Home/>}
/>

<Route
path="/collection"
element={<Collection/>}
/>

<Route
path="/about"
element={<About/>}
/>

<Route
path="/contact"
element={<Contact/>}
/>

<Route
path="/login"
element={<Login/>}
/>

<Route
path="/cart"
element={
<ProtectedRoute>
<Cart/>
</ProtectedRoute>
}
/>

<Route
path="/checkout"
element={
<ProtectedRoute>
<PlaceOrder/>
</ProtectedRoute>
}
/>

<Route
path="/orders"
element={
<ProtectedRoute>
<Orders/>
</ProtectedRoute>
}
/>

</Routes>

</div>

);

}

export default App;