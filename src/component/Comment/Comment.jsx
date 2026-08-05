import { useCallback, useState } from "react"
import CommentInput from "./CommentInput";
import CommentCard from "./CommentCard";

function Comment(props) {

    const [commentId, setCommentId] = useState(1000);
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

    const postComment = useCallback((commentText) => {
        const obj = createCommentobj(commentText)
        const newArray = ([obj, ...props.comments])
        props.setComments(newArray)
    }, [createCommentobj, props.setComments])

    const edit = useCallback((id) => {
        setEditingCommentId(id);
    }, [])

    const updatedComment = useCallback((id, body) => {
        props.setComments(prevComments =>
            prevComments.map(c => c.id === id ? { ...c, body: body } : c)
        );
        setEditingCommentId(null);
    }, [props.setComments]);

    const deleteComment = useCallback((id) => {
        const newArray = props.comments.filter(c => c.id !== id);
        props.setComments(newArray);
    }, [props.comments, props.setComments])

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
            <CommentInput postComment={postComment} />
            <div className="commentListCard">
                <ul style={{ listStyleType: 'none' }}>{displayComments}</ul>
            </div>
        </div >
    );

}
export default Comment