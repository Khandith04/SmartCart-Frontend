import { Link } from "react-router-dom";
import Login from "./pages/Login";

function Navbar(){

return(

<div>

<h1>SmartCart</h1>

<Link to="/">Home</Link>
<Link to="/collection">Collection</Link>
<Link to="/cart">Cart</Link>
<Link to="/login">

Login

</Link>

</div>

)

}

export default Navbar;