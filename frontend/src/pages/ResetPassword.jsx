import { useState } from "react";
import { useParams,useNavigate } from "react-router-dom";
import axios from "../api/axios";

export default function ResetPassword(){

  const { token } = useParams();
  const navigate = useNavigate();

  const [password,setPassword] = useState("");

  const handleSubmit = async (e)=>{
    e.preventDefault();

    try{
      await axios.post(`/reset-password/${token}`,{password});
      alert("Password reset successful");
      navigate("/");
    }
    catch(err){
      alert("Error resetting password");
    }
  }

  return(

    <form onSubmit={handleSubmit}>

      <h2>Reset Password</h2>

      <input
        type="password"
        placeholder="New Password"
        onChange={(e)=>setPassword(e.target.value)}
      />

      <button type="submit">
        Reset Password
      </button>

    </form>

  )
}