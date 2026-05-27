import ProductItem from "./ProductItem";

function RelatedProducts({products}){

return(

<div>

<h2 className="text-2xl font-bold">

Related Products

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

export default RelatedProducts;