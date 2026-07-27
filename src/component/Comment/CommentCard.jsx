import "./CommentCard.css"
function CommentCard(props) {
    return (
        <div className="commentCard">
            <div className="commentBody">
                <p>{props.c.body}</p>
            </div>

            <div className="commentFooter">
                {props.c.userId === props.currUser &&
                    <button onClick={() => props.edit(props.c.id)}>Edit</button>
                }

                {(props.editingCommentId === props.c.id && props.editComment) && (
                    <>
                        <label>Comment:
                            <input value={props.body} onChange={props.handelContentChange} type="text" />
                        </label>
                        <button onClick={props.updatedComment}>Save</button>
                    </>
                )}

                {props.c.userId === props.currUser &&
                    <button className="delete-btn" onClick={() => props.deleteComment(props.c.id)}>Delete</button>
                }
            </div>
        </div>
    );
}

export default CommentCard;