import { Navigate, useNavigate } from "react-router-dom";

const Dashboard = () => {
    const user = sessionStorage.getItem("user");
    const navigate = useNavigate();

    const handleLogout = () => {
        sessionStorage.clear()
        navigate("/login");
    }
    
    return (
        <>
            welcome, {user}
            <button onClick={handleLogout}>Logout</button>

            <a href="/product">Product List</a>
        </>
    )
}

export default Dashboard