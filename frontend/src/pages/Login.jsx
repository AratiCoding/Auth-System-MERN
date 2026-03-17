import { useState } from "react";
import { useAuth } from "../auth/useAuth";
import { useNavigate,Link } from "react-router-dom";

export default function Login(){

    const {login} = useAuth();
    const navigate = useNavigate();
    const [email,setEmail] = useState("");
      const [password, setPassword] = useState("");

    const handleSubmit = async (e)=>{
        e.preventDefault();
        try {
            await login(email,password);
             console.log("Login success");
            navigate("/dashboard");
        } catch (error) {
            alert("Login failed");
        }
    };

    return (
    <form onSubmit={handleSubmit}>
        <h2>Login</h2>
        <input type="email"
        placeholder="email"
        onChange={(e)=>setEmail(e.target.value)}
         />
         <input type="password"
         placeholder="password"
         onChange={(e)=>setPassword(e.target.value)} />
         <button type="submit">Login</button>

      <p>
        <Link to="/forgot-password">Forgot Password?</Link>
      </p>

      <p>
        <Link to="/register">Register</Link>
      </p>
    </form>
    );
}
