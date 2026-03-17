import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/useAuth";

export default function Register(){

  const { register } = useAuth();
  const navigate = useNavigate();

  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const handleSubmit = async (e) =>{
    e.preventDefault();

    try{
        await register({ name, email, password });
        navigate("/");
    }catch(err){
        console.log(err);
        alert("Registration failed");
    }
  };

  return (
    <form onSubmit={handleSubmit}>

      <h2>Register</h2>

      <input
        placeholder="Name"
        onChange={(e)=>setName(e.target.value)}
      />

      <input
        placeholder="Email"
        onChange={(e)=>setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e)=>setPassword(e.target.value)}
      />

      <button type="submit">Register</button>

    </form>
  )
}