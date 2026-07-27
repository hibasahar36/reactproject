
import profile from "../../assets/profile.avif";
import "./profileHeader.css"
function ProfileHeader(props) {

    return (<>
        <div className="profileHeaderContainer">
            <div className="profileLeft">
                <img src={profile} alt="profile pic" />
            </div>

            <div className="profileRight">
                <ul>
                    <li><h2>{props.name || "User"}</h2></li>
                    <li><h3>{props.email || "user@gmail.com"}</h3></li>
                    <div className="buttons">
                        <li><button>Edit Profile</button></li>
                        <li><button>Sign out</button></li>
                    </div>
                </ul>
            </div>
        </div>
    </>);

}

export default ProfileHeader