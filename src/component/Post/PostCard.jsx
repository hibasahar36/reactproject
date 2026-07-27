import { useNavigate } from "react-router-dom";
import Comment from "../Comment/Comment";
import commentIcon from "../../assets/comment-icon.jfif";
import "./postCards.css"
function PostCard(props) {

    function sentenceCase(text) {
        return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
    }

    return (
        <div className="postcontainer">
            <div className="postHeader">
                <h2>{sentenceCase(props.p.title)}</h2>
            </div>
            <hr />
            <div className="postBody">
                <p>{sentenceCase(props.p.body)}</p>
            </div>
            <div className="postFooter">
                {props.showCommentId === props.p.id ? <Comment
                    postId={props.p.id}
                    currUser={props.currUser}
                    postComments={props.postComments}
                    comments={props.comments}
                    setComments={props.setComments} />
                    :
                    (
                        <button className="commentBtn" onClick=
                            {() => props.navComment(props.p.id)}> <img src={commentIcon} alt="" /></button>
                    )}
                { }
            </div>

        </div>
    );
}
export default PostCard