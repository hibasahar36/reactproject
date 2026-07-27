import "./nav.css"
import { NavLink as Link } from "react-router-dom";
import profileLogo from "../../assets/profilelogo.jpg";
function Nav() {

    return (
        <div className="navContainer">

            <div className="leftnav">
                <ul className="navList">
                    <li> <Link to="/Post">Home</Link> </li>
                    <li><Link to="/Profile">Profile</Link></li>
                    <li> <Link to="/CreatePost">Create Post</Link> </li>
                </ul>
            </div>

            <div className="right">
                <ul className="navList">
                    {/* <li><img src={profileLogo} alt="profile-logo" /></li> */}
                    <li><Link to="/Signup">SignUp</Link></li>
                    <li><Link to="/">Login</Link></li>
                </ul>
            </div>

        </div>
    );
}
export default Nav