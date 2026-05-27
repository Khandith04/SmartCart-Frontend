import ProductItem from "./ProductItem";

function BestSeller({products}){

const best=products.filter(
(item)=>item.bestSeller===true
);

return(

<div>

<h2 className="text-2xl font-bold my-5">

Best Sellers

</h2>

<div className="grid grid-cols-4 gap-4">

{
best.map((item)=>(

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

export default BestSeller;