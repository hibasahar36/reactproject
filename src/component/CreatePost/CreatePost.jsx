import { useState } from "react";
import "./CreatePost.css"
import Nav from "../Navbar/Nav";
import { useNavigate } from "react-router-dom";

function CreatePost(props) {

    const [title, setTitle] = useState("")
    const [body, setBody] = useState("")

    function handleTitleChange(e) {
        setTitle(e.target.value)
    }

    function handleBodyChange(e) {
        setBody(e.target.value)
    }
    const postArray = props.postArray
    const navigate = useNavigate()
    function createPost() {
        const newId = postArray.length > 0 ? postArray[postArray.length - 1].id + 1 : 1;
        if (props.currUser !== null && title !== "" && body !== "") {
            console.log("create post button pressed")
            const post = {
                id: newId,
                title: title,
                body: body,
                userId: props.currUser,
            }
            props.setPostArray(prev => [...prev, post])
            navigate("/Post")
        }
        else {
            alert("Invalid Post")
        }
    }

    function cancelPost() {
        setBody("")
        setTitle("")
    }

    return (
        <>
            <Nav />
            <div className="centerForm">

                <div className="createPostContainer">

                    <div className="header">
                        <h1>Create New Post</h1>
                    </div>

                    <div className="create-form">
                        <label>Title:
                            <input type="text" value={title} onChange={handleTitleChange} />
                        </label>
                        <label>Body:
                            <input type="text" value={body} onChange={handleBodyChange} />
                        </label>
                        <div className="buttons">
                            <button onClick={createPost}>Post</button>
                            <button onClick={cancelPost}>Cancel</button>
                        </div>
                    </div>

                </div>

            </div>
        </>
    );
}
export default CreatePost