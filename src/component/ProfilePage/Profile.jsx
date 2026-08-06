import Nav from "../Navbar/Nav";
import ProfileHeader from "./ProfileHeader";
import MyPost from "../MyPost/MyPost";
import styles from "./Profile.module.css"
function Profile(props) {
    return (
        <ProfileHeader currUser={props.currUser} setCurrUser={props.setCurrUser} postArray={props.postArray} />
    );
}
export default Profile