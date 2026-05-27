import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login(){

const navigate=
useNavigate();

const [isRegister,setIsRegister]=
useState(false);

const [formData,setFormData]=
useState({

username:"",
email:"",
password:""

});

const handleChange=(e)=>{

setFormData({

...formData,
[e.target.name]:
e.target.value

});

};

const validatePassword=(password)=>{

const strongPassword=

/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

return strongPassword.test(
password
);

};

const handleSubmit=()=>{

const users=

JSON.parse(
localStorage.getItem(
"users"
)
) || [];

if(isRegister){

if(
formData.username==="" ||
formData.email==="" ||
formData.password===""

){

alert(
"Fill all fields"
);

return;

}

if(
!validatePassword(
formData.password
)
){

alert(
"Password needs uppercase, lowercase, number, special character and 8+ length"
);

return;

}

const existingUser=

users.find(
(user)=>

user.email===
formData.email

);

if(existingUser){

alert(
"User already exists"
);

return;

}

users.push(
formData
);

localStorage.setItem(

"users",
JSON.stringify(users)

);

alert(
"Registration Successful"
);

setIsRegister(false);

}

else{

const user=

users.find(

(user)=>

user.email===
formData.email &&

user.password===
formData.password

);

if(user){

localStorage.setItem(
"loggedUser",
JSON.stringify(user)
);

alert(
"Login Successful"
);

navigate("/");

}

else{

alert(
"Invalid Credentials"
);

}

}

};

return(

<div className="login-container">

<div className="login-card">

<h1>

{

isRegister

?

"Register"

:

"Login"

}

</h1>

{

isRegister &&

<input

type="text"

name="username"

placeholder=
"Username"

value=
{formData.username}

onChange=
{handleChange}

/>

}

<input

type="email"

name="email"

placeholder=
"Email"

value=
{formData.email}

onChange=
{handleChange}

/>

<input

type="password"

name="password"

placeholder=
"Password"

value=
{formData.password}

onChange=
{handleChange}

/>

<button
onClick={handleSubmit}
>

{

isRegister

?

"Register"

:

"Login"

}

</button>

<p
className="toggle-text"
onClick={()=>

setIsRegister(
!isRegister
)

}
>

{

isRegister

?

"Already have account? Login"

:

"New user? Register"

}

</p>

</div>

</div>

);

}

export default Login;