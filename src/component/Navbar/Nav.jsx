import styles from "./nav.module.css"
import { NavLink, useLocation } from "react-router-dom";
import { FaHouse } from "react-icons/fa6";
import { FaPenToSquare } from "react-icons/fa6";
import { FaUserCircle } from "react-icons/fa";
import { FaRightFromBracket } from "react-icons/fa6";

function Nav(props) {
    const location = useLocation()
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
                <NavLink to="/" className={({ isActive }) =>
                    isActive ? `${styles.navLink} ${styles.activeLink}` : styles.navLink
                }><FaRightFromBracket /> Sign out</NavLink>
            </div>

        </div >
    );
}
export default Nav