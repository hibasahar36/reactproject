import { FaUserCircle } from "react-icons/fa";
import { FaRightFromBracket } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import { FaCalendarAlt } from "react-icons/fa";
import { FaPenToSquare } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
import styles from "./profileHeader.module.css"
function ProfileHeader(props) {

    const navigate = useNavigate()

    function handleSignOut() {
        props.setCurrUser(null)
        localStorage.removeItem("currentUser")
        navigate("/")
    }

    const myPost = props.postArray.filter(p => p.userId == props.currUser.id)
    const myPostNum = myPost.length

    return (<>
        <div className={styles.profileHeaderContainer}>
            <div className={styles.profileCard}>
                <div className={styles.profileLeft}>
                    <FaUserCircle className={styles.profileImg} />
                    {/* <button className={styles.SignOutBtn} onClick={handleSignOut}><div className="ProfileIcon"><FaRightFromBracket /><p>Sign out</p></div></button> */}
                </div>

                <div className={styles.profileRight}>
                    <h2>{props.currUser.name}</h2>
                    <p><MdEmail className="Icon" /> {props.currUser.email}</p>
                    <p>
                        <FaCalendarAlt className="Icon" />
                        Joined: {props.currUser?.joined?.split('T')[0]}
                    </p>
                    <p><FaPenToSquare className="Icon" />Posts: {myPostNum}</p>
                </div>
            </div>
        </div>
    </>);

}

export default ProfileHeader