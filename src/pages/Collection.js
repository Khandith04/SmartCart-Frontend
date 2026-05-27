import { useEffect,useState } from "react";

import ProductItem from "../components/ProductItem";
import SearchBar from "../components/SearchBar";
import API from "../services/api";

function Collection(){

const [search,setSearch]=useState("");
const [products,setProducts]=useState([]);
const [loading,setLoading]=useState(true);

useEffect(()=>{

getProducts();

},[]);

const getProducts=async()=>{

try{

const response=
await API.get("/products");

console.log(
"Products:",
response.data
);

setProducts(
response.data
);

}
catch(error){

console.log(
error
);

}

finally{

setLoading(false);

}

};

const filteredProducts=

products.filter(
(product)=>

product.name
.toLowerCase()
.includes(
search.toLowerCase()
)

);

return(

<div className="container">

<h1>

Collection

</h1>

<SearchBar
search={search}
setSearch={setSearch}
/>

{

loading ?

<h2>
Loading...
</h2>

:

<div className="product-grid">

{

filteredProducts.length>0 ?

filteredProducts.map(
(product)=>(

<ProductItem
key={product.id}
product={product}
/>

))

:

<h2>
No Products Found
</h2>

}

</div>

}

</div>

);

}

export default Collection;