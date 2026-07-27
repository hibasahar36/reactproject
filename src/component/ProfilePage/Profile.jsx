import Nav from "../Navbar/Nav";
import ProfileHeader from "./ProfileHeader";
import MyPost from "./MyPost";
function Profile(props) {
    return (
        <>
            <Nav />
            <ProfileHeader name={props.name} email={props.email} />
            <MyPost postArray={props.postArray} email={props.email} />
        </>
    );
}
export default Profile