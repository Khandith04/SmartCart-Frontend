import ProductItem from "./ProductItem";

function LatestCollection({products}){

return(

<div>

<h2 className="text-2xl font-bold my-5">

Latest Collection

</h2>

<div className="grid grid-cols-4 gap-4">

{
products.map((item)=>(
<ProductItem
key={item.id}
product={item}
/>
))
}

</div>

</div>

)

}

export default LatestCollection;