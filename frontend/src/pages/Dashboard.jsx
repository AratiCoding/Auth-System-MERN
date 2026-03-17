import { useAuth } from "../auth/useAuth";

export default function Dashboard(){
      const { logout } = useAuth();
       return(

    <div>

      <h1>Dashboard</h1>

      <p>You are logged in</p>

      <button onClick={logout}>
        Logout
      </button>

    </div>

  )
}