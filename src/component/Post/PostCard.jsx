import { useLocation, useNavigate } from "react-router-dom";
import { useCallback, useState } from "react";
import Comment from "../Comment/Comment";
import DeleteConfirmation from "./DeleteConfirmation";
import PostEditForm from "./PostEditForm";
import commentIcon from "../../assets/comment-icon.jfif";
import styles from "./PostCards.module.css"
import { ShowerHead } from "lucide-react";
function PostCard(props) {

    const [showDeleteModal, setShowDeleteModal] = useState(false)
    const [showEditForm, setShowEditForm] = useState(false)

    const navigate = useNavigate()
    const location = useLocation()
    const path = location.pathname



    function sentenceCase(text) {
        return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
    }

    const viewPost = useCallback(() => {
        const postId = props.p.id
        navigate(`/Post/${postId}`)
    }, [props.p.id])

    function calcPostAge() {
        const millisecs = Date.now() - props.p.created;
        const secs = Math.floor(millisecs / 1000)
        const mins = Math.floor(secs / 60)
        const hours = Math.floor(mins / 60)
        if (hours > 0)
            return `${hours} hour${hours > 1 ? 's' : ''} ago`
        if (mins > 0)
            return `${mins} minute${mins > 1 ? 's' : ''} ago`
        if (secs > 0)
            return `${secs} second${secs > 1 ? 's' : ''} ago`
    }

    return (
        <div>
            {!showEditForm &&
                <div className={styles.postcontainer}>
                    <div className={styles.postMetadata}>
                        {props.p.userId >= 1 && props.p.userId <= 10 ? <p>User {props.p.userId}</p> : <p>{props.p.userName}</p>}
                        {props.p.userId >= 1 && props.p.userId <= 10 ? <p>1 year ago</p> : <p>{calcPostAge()}</p>}
                    </div>
                    <div className={styles.postHeader}>
                        <h2>{sentenceCase(props.p.title)}</h2>
                    </div>
                    <hr />
                    <div className={styles.postBody}>
                        <p>{sentenceCase(props.p.body)}</p>
                    </div>
                    <div className={styles.postFooter}>
                        {props.p.userId === props.currUser.id ? <button className={styles.deleteBtn} onClick={() => { setShowDeleteModal(true) }}>Delete post</button> : null}
                        <button className={styles.viewBtn} onClick={viewPost}>Read more</button>
                        {props.p.userId === props.currUser.id && path === "/CreatePost" ? <button className={styles.editbtn} onClick={() => { setShowEditForm(true) }} >Edit</button> : null}
                    </div>
                    {showDeleteModal && (
                        <DeleteConfirmation
                            p={props.p}
                            deletePost={props.deletePost}
                            closeModal={() => setShowDeleteModal(false)}
                        />
                    )}
                </div >
            }
            {
                showEditForm && (
                    <PostEditForm
                        p={props.p}
                        postArray={props.postArray}
                        setPostArray={props.setPostArray}
                        closeEdit={() => setShowEditForm(false)}
                    />
                )
            }
        </div>

    );
}
export default PostCard