import { useState } from "react";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Post.css"
import Comment from "../Comment/Comment";
import Nav from "../Navbar/Nav";
import PostCard from "./PostCard";
import commentIcon from "../../assets/comment-icon.jfif";

function Post(props) {

    const [comments, setComments] = useState([])
    const [showCommentId, setCommentId] = useState()

    useEffect(() => {
        async function loadData() {
            if (props.postArray.length === 0) {
                const postRes = await fetch("https://jsonplaceholder.typicode.com/posts");
                const posts = await postRes.json();
                props.setPostArray(posts);

                let allComments = [];
                for (const post of posts) {
                    const commentRes = await fetch(`https://jsonplaceholder.typicode.com/posts/${post.id}/comments`);
                    const fetchedComments = await commentRes.json();
                    allComments = [...allComments, ...fetchedComments];
                }
                setComments(allComments);
            }
        }
        loadData();
    }, [props.postArray.length]);

    function navComment(id) {
        setCommentId(id)
    }
    const navigate = useNavigate()
    function postComments(commentObj) {
        if (props.currUser !== "") {
            setComments([...comments, commentObj])
        }
        else {
            alert("You are not logged in. Please log in to continue")
            navigate("/")
        }
    }
    const postCards = props.postArray.slice(1).map((p, index) =>
        <li className="listItem" key={p.id}>
            <PostCard
                p={p}
                currUser={props.currUser}
                showCommentId={showCommentId}
                navComment={navComment}
                postComments={postComments}
                comments={comments}
                setComments={setComments}
            />

        </li>

    )

    return (
        <div>
            <Nav></Nav>

            <div className="post-container">
                <h2 className="heading">Share your thoughts!</h2>
                <ul className="post-list">{postCards}</ul>
            </div>
        </div>
    );
}
export default Post