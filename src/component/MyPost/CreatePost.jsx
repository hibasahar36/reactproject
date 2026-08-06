import { useState } from "react";
import styles from "./CreatePost.module.css"
import Nav from "../Navbar/Nav";
import MyPost from "./MyPost";
import CreatePostForm from "./CreatePostForm";

function CreatePost(props) {

    const [showForm, setShowForm] = useState(false)
    const [text, setText] = useState("+ Create New Post")

    function showCreateForm() {
        setShowForm(prev => !prev)
        if (showForm == false)
            setText("Close")
        else
            setText("+ Create New Post")
    }

    return (
        <>
            <div className={styles.createPostContainer}>

                <div className={styles.header}>
                    <h1>My Posts</h1>
                    <p>Manage your posts</p>
                    <button className={styles.createBtn} onClick={showCreateForm}>{text}</button>
                </div>

                {showForm &&
                    <div className={styles.form}>
                        <CreatePostForm postArray={props.postArray}
                            currUser={props.currUser}
                            addNewPost={props.addNewPost} />
                    </div>
                }

                <div className={styles.posts}>
                    <MyPost postArray={props.postArray} setPostArray={props.setPostArray} currUser={props.currUser} deletePost={props.deletePost} />
                </div>

            </div>

        </>
    );
}
export default CreatePost