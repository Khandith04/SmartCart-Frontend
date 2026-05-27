import { Link } from "react-router-dom";

function Orders(){

return(

<div className="orders-container">

<div className="orders-card">

<div className="success-icon">

✅

</div>

<h1>

Order Placed Successfully

</h1>

<p>

Thank you for shopping with SmartCart

</p>

<p>

Your order is being processed and will be delivered soon.

</p>

<Link to="/collection">

<button
className="continue-btn"
>

Continue Shopping

</button>

</Link>

</div>

</div>

)

}

export default Orders;