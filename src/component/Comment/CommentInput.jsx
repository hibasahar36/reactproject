import { useState } from "react";
import "./CommentInput.css";

function CommentInput(props) {
    const [body, setBody] = useState("");

    const handleBodyChange = e => setBody(e.target.value);

    function handlePostClick() {
        props.post(body);
        setBody("");
    }

    return (
        <div className="commentInputContainer">
            <label className="commentLabel">

                Comment:
                <input
                    type="text"
                    value={body}
                    onChange={handleBodyChange}
                    className="commentInputField"
                    placeholder="Write a comment..."
                />
            </label>

            <div className="commentButtonGroup">
                <button className="btnPrimary" onClick={handlePostClick}>Post</button>
                <button className="btnSecondary" onClick={props.showAll}>Comments</button>
            </div>
        </div>
    );
}

export default CommentInput;