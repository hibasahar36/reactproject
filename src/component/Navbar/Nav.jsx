import styles from "./nav.module.css"
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { FaHouse } from "react-icons/fa6";
import { FaPenToSquare } from "react-icons/fa6";
import { FaUserCircle } from "react-icons/fa";
import { FaRightFromBracket } from "react-icons/fa6";

function Nav(props) {
    const location = useLocation()
    const navigate = useNavigate()

    function handleSignOut() {
        props.setCurrUser(null);
        localStorage.removeItem("currentUser");

        navigate("/", { replace: true });
    }

    return (
        <div className={styles.navContainer}>

            <div className={styles.leftnav}>

                <NavLink to="/Post" className={({ isActive }) =>
                    isActive ? `${styles.navLink} ${styles.activeLink}` : styles.navLink
                }><FaHouse className={styles.reactIcon} /> Home </NavLink>
                <NavLink to="/CreatePost" className={({ isActive }) =>
                    isActive ? `${styles.navLink} ${styles.activeLink}` : styles.navLink
                }><FaPenToSquare className={styles.reactIcon} /> My Post</NavLink>
                <NavLink to="/Profile" className={({ isActive }) =>
                    isActive ? `${styles.navLink} ${styles.activeLink}` : styles.navLink
                }><FaUserCircle className={styles.reactIcon} /> Profile</NavLink>
            </div>

            <div className={styles.rightnav}>
                <button onClick={handleSignOut}><FaRightFromBracket className={styles.reactIcon} /> Sign out</button>
            </div>

        </div >
    );
}
export default Nav