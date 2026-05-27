import { createContext, useState } from "react";

export const ShopContext = createContext();

function ShopContextProvider({ children }) {

const [cartItems, setCartItems] = useState(() => {

const savedCart =
localStorage.getItem("cart");

return savedCart
? JSON.parse(savedCart)
: [];

});

const addToCart = (product) => {

setCartItems((prev)=>{

let updatedCart;

const existingItem = prev.find(
(item)=>item.id===product.id
);

if(existingItem){

updatedCart = prev.map((item)=>

item.id===product.id

?

{
...item,
quantity:item.quantity+1
}

:

item

);

}

else{

updatedCart=[

...prev,

{
...product,
quantity:1
}

];

}

localStorage.setItem(
"cart",
JSON.stringify(updatedCart)
);

return updatedCart;

});

};

const removeFromCart=(id)=>{

setCartItems((prev)=>{

const updatedCart =
prev.filter(
(item)=>item.id!==id
);

localStorage.setItem(
"cart",
JSON.stringify(updatedCart)
);

return updatedCart;

});

};

const value={

cartItems,
addToCart,
removeFromCart

};

return(

<ShopContext.Provider value={value}>

{children}

</ShopContext.Provider>

);

}

export default ShopContextProvider;