import { Link } from "react-router-dom";

function Home(){

return(

<div className="home">

<div className="hero-section">

<h1>

Welcome To SmartCart

</h1>

<p>

Discover amazing products at the best prices

</p>

<Link to="/collection">

<button>

Shop Now

</button>

</Link>

</div>

<div className="features">

<div className="feature-card">

<h3>

🚚 Free Delivery

</h3>

<p>

Fast and free shipping on orders

</p>

</div>

<div className="feature-card">

<h3>

💳 Secure Payment

</h3>

<p>

Safe and secure payment methods

</p>

</div>

<div className="feature-card">

<h3>

⭐ Best Quality

</h3>

<p>

Premium products with top quality

</p>

</div>

</div>

</div>

)

}

export default Home;