import { useState } from "react"
import CommentInput from "./CommentInput";
import CommentCard from "./CommentCard";

function Comment(props) {

    const [commentId, setCommentId] = useState(1000);
    const [body, setBody] = useState("");
    const [showAllComments, setShowAllComments] = useState(true);
    const [editingCommentId, setEditingCommentId] = useState(null);
    const [editComment, setEditComment] = useState(false);
    const [editIndex, setEditIndex] = useState(null);

    function handelContentChange(e) {
        setBody(e.target.value)
    }

    function createCommentobj(commentText) {
        const cmtId = commentId + 1
        setCommentId(cmtId)
        const commentContent = {
            id: cmtId,
            postId: props.postId,
            body: commentText,
            userId: props.currUser,
        }
        return commentContent
    }

    function post(commentText) {
        props.postComments(createCommentobj(commentText))
        setShowAllComments(true)
    }

    function showAll() {
        setShowAllComments(prev => !prev)
    }

    function edit(id) {
        setEditingCommentId(id);
        setEditComment(true)
        const idx = props.comments.findIndex(c => c.id === id);
        setEditIndex(idx)
        setBody(props.comments[idx].body)
    }

    function updatedComment() {
        const updatedArray = [...props.comments]
        updatedArray[editIndex].body = body
        props.setComments(updatedArray)
        setEditComment(false)
        setShowAllComments(true)
    }

    function deleteComment(id) {
        const newArray = props.comments.filter(c => c.id !== id);
        props.setComments(newArray);
    }

    const displayComments = props.comments
        .filter(c => c.postId === props.postId)
        .map((c, index) => (
            <li key={c.id} className="commentItem">
                <CommentCard
                    c={c}
                    currUser={props.currUser}
                    handelContentChange={handelContentChange}
                    updatedComment={updatedComment}
                    deleteComment={deleteComment}
                    editingCommentId={editingCommentId}
                    body={body}
                    editComment={editComment}
                    edit={edit}
                />
            </li>
        ));

    return (
        <div>
            <CommentInput post={post} showAll={showAll} />
            {showAllComments && <div className="commentListCard">
                <ul>{displayComments}</ul>
            </div>}
        </div>
    );

}
export default Comment