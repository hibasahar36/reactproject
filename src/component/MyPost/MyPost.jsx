import styles from "./mypost.module.css"
import PostCard from "../Post/PostCard";
import { useMemo } from "react";

function MyPost(props) {
    const myPost = useMemo(() => {
        return props.postArray.filter(p => p.userId == props.currUser.id)
            .map((p) => (
                <li className="mypostContainer" key={p.id}>
                    <PostCard p={p}
                        currUser={props.currUser}
                        deletePost={props.deletePost}
                        postArray={props.postArray}
                        setPostArray={props.setPostArray}
                    />
                </li>
            ))
    }, [props.currUser, props.postArray])

    return (
        <div className={styles.mypost}>
            <div>
                {myPost.length > 0 ? (
                    <ul className={styles.mypostList}>{myPost}</ul>) : (
                    <div className={styles.noPost}>
                        <p>You haven't created any posts yet!</p>
                    </div>
                )}
            </div>
        </div>
    );
}
export default MyPost