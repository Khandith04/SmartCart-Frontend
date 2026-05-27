import {useParams} from "react-router-dom";

function Product(){

const {id}=useParams();

return(

<div className="p-10">

<h1>

Product ID : {id}

</h1>

</div>

)

}

export default Product;