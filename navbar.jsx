import {Link} from "react-router"
const navbar=()=>{
    return(
        <div className="navbar">
            <Link to="/">Home</Link>
            <Link to="/mycart">My cart</Link>
            <Link to="/myorders">My orders</Link>
            <Link to="/settings">Settings</Link>
            <Link to="/logout">Logout</Link>
        </div>
    )


    export default navbar
}