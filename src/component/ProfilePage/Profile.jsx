import Nav from "../Navbar/Nav";
import ProfileHeader from "./ProfileHeader";
import MyPost from "../MyPost/MyPost";
function Profile(props) {
    return (
        <>
            <Nav currUser={props.currUser} />
            <div className="centerProfileHeader"><ProfileHeader currUser={props.currUser} setCurrUser={props.setCurrUser} postArray={props.postArray} /></div>
        </>
    );
}
export default Profile