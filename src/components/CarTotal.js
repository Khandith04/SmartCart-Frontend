function CartTotal({total}){

return(

<div className="border p-5">

<h2 className="font-bold">

Cart Total

</h2>

<hr/>

<p className="mt-4">

Total : ₹ {total}

</p>

</div>

)

}

export default CartTotal;