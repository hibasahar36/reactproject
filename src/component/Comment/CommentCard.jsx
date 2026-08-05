import styles from "./CommentCard.module.css"
import { memo } from "react";
import InputFeild from "../Signup/InputFeild";
import EditCommentForm from "./EditCommentForm";
import React from "react";

function CommentCard(props) {

    return (
        <div className={styles.commentCard}>

            <div className={styles.postMetadata}>
                <p>{props.c.name}</p>
            </div>

            <div className={styles.commentBody}>
                <p>{props.c.body}</p>
            </div>

            <div className={styles.commentFooter}>
                {props.c.email === props.currUser.email && !(props.editingCommentId === props.c.id) ?
                    <>
                        <button onClick={() => props.edit(props.c.id)}>Edit</button>
                        <button className="delete-btn" onClick={() => props.deleteComment(props.c.id)}>Delete</button>
                    </> : null
                }

                {(props.editingCommentId === props.c.id) && (
                    <EditCommentForm id={props.c.id} body={props.c.body} updatedComment={props.updatedComment} />
                )}
            </div>
        </div >
    );
}

export default memo(CommentCard);