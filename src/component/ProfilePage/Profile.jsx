import Nav from "../Navbar/Nav";
import ProfileHeader from "./ProfileHeader";
import MyPost from "../MyPost/MyPost";
import styles from "./Profile.module.css"
function Profile(props) {
    return (
        <div className={styles.profileContainer}>
            <Nav currUser={props.currUser} setCurrUser={props.setCurrUser} />
            <ProfileHeader currUser={props.currUser} setCurrUser={props.setCurrUser} postArray={props.postArray} />
        </div>
    );
}
export default Profile