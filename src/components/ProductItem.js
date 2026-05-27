import API from "../services/api";

function ProductItem({product}){

const addToCart=
async()=>{

try{

const cartData={

productName:
product.name,

price:
product.price,

quantity:
1

};

console.log(
"Sending:",
cartData
);

const response=

await API.post(
"/cart",
cartData
);

console.log(
"Response:",
response.data
);

alert(
"Added To Cart Successfully"
);

}
catch(error){

console.log(
"Error:",
error
);

console.log(
"Response:",
error.response
);

alert(
"Failed To Add Cart"
);

}

};

return(

<div className="product-card">

<h3>
{product.name}
</h3>

<p>
₹ {product.price}
</p>

<button
onClick={addToCart}
>

Add To Cart

</button>

</div>

);

}

export default ProductItem;