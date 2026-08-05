import { useState } from "react";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./Post.module.css"
import Comment from "../Comment/Comment";
import Nav from "../Navbar/Nav";
import PostCard from "./PostCard";
import commentIcon from "../../assets/comment-icon.jfif";

function Post(props) {
    useEffect(() => {
        async function loadData() {
            if (!props.postArray || props.postArray.length < 100) {
                try {
                    const postRes = await fetch("https://jsonplaceholder.typicode.com/posts");
                    const apiPosts = await postRes.json();

                    props.setPostArray(prevPosts => {
                        const existingIds = new Set(prevPosts.map(post => post.id));
                        const newPosts = apiPosts.filter(apiPost => !existingIds.has(apiPost.id));
                        return [...prevPosts, ...newPosts];
                    });
                } catch (error) {
                    console.error("Failed to fetch data:", error);
                }
            }
        }
        loadData();
    }, [props.postArray]);

    const postCards = props.postArray.map((p) =>
        <li className="listItem" key={p.id}>
            <PostCard
                p={p}
                currUser={props.currUser}
                deletePost={props.deletePost}
            />
        </li>

    )

    return (
        <>
            <Nav currUser={props.currUser} setCurrUser={props.setCurrUser}></Nav>

            <div className={styles.postContainer}>
                <div className={styles.heading}>
                    <h1>Hi, {props.currUser.name}!👋</h1>
                    <p>Discover what everyone is talkin about!</p>
                </div>
                <div className={styles.sectionDivider}>
                    <h2>Latest posts</h2>
                    <hr />
                </div>
                <ul className={styles.postList}>{postCards}</ul>
            </div>
        </>
    );
}
export default Post