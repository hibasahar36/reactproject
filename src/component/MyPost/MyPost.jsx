import styles from "./mypost.module.css"
import PostCard from "../Post/PostCard";

function MyPost(props) {
    const myPost = (props.postArray || []).filter(p => p.userId == props.currUser.id)
        .map((p) => (
            <li className="mypostContainer" key={p.id}>
                <PostCard p={p} currUser={props.currUser} deletePost={props.deletePost} />
            </li>
        ))

    return (
        <div className={styles.mypost}>
            {/* <div className={styles.mypostHeader}>
                <h1 >My Posts</h1>
                <p>Manage, edit and organize your published posts.</p>
            </div> */}

            <div>
                {myPost.length > 0 ? (
                    <ul className={styles.mypostList}>{myPost}</ul>) : (<p>You haven't created any posts yet!</p>
                )}
            </div>
        </div>
    );
}
export default MyPost