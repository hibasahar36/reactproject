import { useState } from "react";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./Post.module.css"
import Comment from "../Comment/Comment";
import Nav from "../Navbar/Nav";
import PostCard from "./PostCard";
import commentIcon from "../../assets/comment-icon.jfif";
import Pagination from "./Pagination";

function Post(props) {

    const [currPage, setCurrPage] = useState(1)
    const postsPerPage = 10
    const lastPost = currPage * postsPerPage
    const firstPost = lastPost - postsPerPage
    const currPosts = props.postArray.slice(firstPost, lastPost)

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

    useEffect(() => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        })
    }, [currPage])

    const postCards = currPosts.map((p) =>
        <li className="listItem" key={p.id}>
            <PostCard
                p={p}
                currUser={props.currUser}
                deletePost={props.deletePost}
            />
        </li>

    )

    return (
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
            <Pagination totalPost={props.postArray.length} postsPerPage={postsPerPage} currPage={currPage} setCurrPage={setCurrPage} />
        </div>
    );
}
export default Post