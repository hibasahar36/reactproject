import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Comment from "../Comment/Comment";
import Nav from "../Navbar/Nav";
import styles from "./singlePost.module.css"
import PostCard from "../Post/PostCard";

function SinglePost(props) {

    const { postId } = useParams()
    const navigate = useNavigate()
    const posts = props.postArray.find(p => Number(p.id) === Number(postId))

    const [comments, setComments] = useState(() => {
        const savedComments = localStorage.getItem(`comments_${postId}`)
        if (savedComments) {
            const parsed = JSON.parse(savedComments)
            return Array.isArray(parsed) ? parsed : []
        }
        return []
    })



    useEffect(() => {
        async function fetchingSinglePost() {
            try {
                const commentRes = await fetch(`https://jsonplaceholder.typicode.com/posts/${postId}/comments`)
                const apiComments = await commentRes.json()
                if (Array.isArray(apiComments)) {
                    setComments(prevComments => {
                        const existingIds = new Set(prevComments.map(c => c.id));
                        const newComments = apiComments.filter(c => !existingIds.has(c.id));
                        const finalArray = [...prevComments, ...newComments];
                        return finalArray;
                    });
                }
            }
            catch (error) {
                console.error("faild to fetch the post ", error)
            }
        }
        fetchingSinglePost()
    }, [postId])

    if (!posts) return (<div>Loading...</div>)

    useEffect(() => {
        localStorage.setItem(`comments_${postId}`, JSON.stringify(comments))
    }, [comments, postId])


    return (
        <>
            <Nav />
            <div className={styles.singlePostContainer}>
                <div className={styles.singlePostHeader}>
                    <button type="button" onClick={() => navigate(-1)}>←back</button>
                </div>
                <div className={styles.singlePostBody}>
                    <h2>{posts.title}</h2>
                    <p>{posts.body}</p>
                </div>
                <div className={styles.singlePostComments}>
                    <Comment
                        postId={Number(postId)}
                        currUser={props.currUser}
                        postComments={props.postComments}
                        comments={comments}
                        setComments={setComments}
                    />
                </div>
            </div>
        </>
    );

}
export default SinglePost