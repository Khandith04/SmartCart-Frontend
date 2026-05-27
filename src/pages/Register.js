import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function Register(){

const [username,
setUsername]

=useState("");

const [email,
setEmail]

=useState("");

const [password,
setPassword]

=useState("");

const navigate=
useNavigate();

const register=
async()=>{

try{

const response=

await API.post(
"/auth/register",
{

username,
email,
password

}
);

console.log(
response.data
);

alert(
"Registration Successful"
);

navigate(
"/login"
);

}
catch(error){

console.log(
error
);

alert(
"Registration Failed"
);

}

};

return(

<div style={{padding:"40px"}}>

<h2>

Register

</h2>

<input
type="text"
placeholder="Enter Username"
value={username}
onChange={(e)=>

setUsername(
e.target.value
)

}
/>

<br/><br/>

<input
type="email"
placeholder="Enter Email"
value={email}
onChange={(e)=>

setEmail(
e.target.value
)

}
/>

<br/><br/>

<input
type="password"
placeholder="Enter Password"
value={password}
onChange={(e)=>

setPassword(
e.target.value
)

}
/>

<br/><br/>

<button
onClick={register}
>

Register

</button>

</div>

);

}

export default Register;