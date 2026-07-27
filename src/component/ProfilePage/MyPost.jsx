import PostCard from "../Post/PostCard";
import "./mypost.css"

function MyPost(props) {
    const myPost = props.postArray.filter(p => p.userId.email === props.email)
        .map((p) => (
            <li className="mypost-container" key={p.id}>
                <div className="mypost-title"><h1>{p.title}</h1></div>
                <div className="mypost-body"><p >{p.body}</p></div>
            </li>
        ))
    return (
        <div className="mypost">
            <h1 className="mypost-h1">My Posts</h1>
            <ul className="mypost-list">{myPost}</ul>
        </div>
    );
}
export default MyPost