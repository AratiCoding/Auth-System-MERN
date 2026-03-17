import { Link } from "react-router-dom";
import { useAuth } from "../auth/useAuth";

export default function Navbar(){

  const { user,logout } = useAuth();

  return(

    <nav>

      <Link to="/">Home</Link>

      {user ? (

        <>
          <Link to="/dashboard">Dashboard</Link>
          <button onClick={logout}>Logout</button>
        </>

      ):(

        <>
          <Link to="/">Login</Link>
          <Link to="/register">Register</Link>
        </>

      )}

    </nav>

  )
}