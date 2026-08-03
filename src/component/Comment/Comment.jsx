import { useState } from "react"
import CommentInput from "./CommentInput";
import CommentCard from "./CommentCard";

function Comment(props) {

    const [commentId, setCommentId] = useState(1000);
    const [showAllComments, setShowAllComments] = useState(true);
    const [editingCommentId, setEditingCommentId] = useState(null);
    const [editComment, setEditComment] = useState(false);
    const [editIndex, setEditIndex] = useState(null);

    function createCommentobj(commentText) {
        const cmtId = commentId + 1
        setCommentId(cmtId)
        const commentContent = {
            id: cmtId,
            postId: props.postId,
            body: commentText,
            name: props.currUser.name,
            email: props.currUser.email
        }
        return commentContent
    }

    function showAll() {
        setShowAllComments(prev => !prev)
    }

    function post(commentText) {
        const obj = createCommentobj(commentText)
        const newArray = ([...props.comments, obj])
        props.setComments(newArray)
    }

    function edit(id) {
        setEditingCommentId(id);
        setEditComment(true)
        const idx = props.comments.findIndex(c => c.id === id);
        setEditIndex(idx)
    }

    function updatedComment(body) {
        const updatedArray = [...props.comments]
        updatedArray[editIndex].body = body
        props.setComments(updatedArray)
        setEditComment(false)

    }

    function deleteComment(id) {
        const newArray = props.comments.filter(c => c.id !== id);
        props.setComments(newArray);
    }

    const displayComments = props.comments
        .map((c, index) => (
            <li key={c.id} className="commentItem">
                <CommentCard
                    c={c}
                    currUser={props.currUser}
                    updatedComment={updatedComment}
                    deleteComment={deleteComment}
                    editingCommentId={editingCommentId}
                    editComment={editComment}
                    edit={edit}
                />
            </li>
        ));

    return (
        <div>
            <CommentInput post={post} showAll={showAll} />
            <div className="commentListCard">
                <ul style={{ listStyleType: 'none' }}>{displayComments}</ul>
            </div>
        </div >
    );

}
export default Comment