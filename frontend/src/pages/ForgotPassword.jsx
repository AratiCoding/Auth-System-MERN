import { useState } from "react";
import axios from "../api/axios";

export default function ForgotPassword(){
    const [email,setEmail] = useState("");
    const handleSubmit = async (e) =>{
        e.preventDefault();
        try {
            await axios.post("/forgot-password",{email});
            alert("Reset link sent to email");
        } catch (error) {
            alert("Error sending email");
            
        }
    }

    return(
        <form onSubmit={handleSubmit}>
             <h2>Forgot Password</h2>

      <input
       type="email"
       placeholder="Enter email"
       onChange={(e)=>setEmail(e.target.value)}
      />

      <button type="submit">
        Send Reset Link
      </button>
        </form>
    )
}