import { Routes, Route, useNavigate } from "react-router-dom"
import { useState } from "react"
import LoginPage from "./component/Login/LoginPage"
import SignupPage from "./component/Signup/SignupPage"
import Post from "./component/Post/Post"
import Comment from "./component/Comment/Comment"
import CreatePost from "./component/MyPost/CreatePost"
import Profile from "./component/ProfilePage/Profile"
import ProtectedRoutes from "./component/ProtectedRoutes/ProtectedRoutes"
import SinglePost from "./component/SinglePost/SinglePost"

function App() {
  const [users, setUsers] = useState(() => { return JSON.parse(localStorage.getItem("users")) || [] });

  const [currUser, setCurrUser] = useState(() => { return JSON.parse(localStorage.getItem("currentUser")) || null });

  const [postArray, setPostArray] = useState(() => {
    const savedPost = localStorage.getItem("posts")
    try {
      if (savedPost) {
        const parsedData = JSON.parse(savedPost);
        if (Array.isArray(parsedData)) {
          return parsedData;
        }
        return []
      }
    }
    catch (error) {
      console.error("failed to load post ", error)
      return []
    }
    return []
  });

  const navigate = useNavigate()

  function handleSignup(user) {
    const userId = 100 + users.length + 1
    const newUser = {
      id: userId,
      joined: new Date().toISOString(),
      ...user
    }
    const updatedUsers = [...users, newUser]
    setUsers(updatedUsers)
    localStorage.setItem("users", JSON.stringify(updatedUsers))
    setCurrUser(newUser)
    localStorage.setItem("currentUser", JSON.stringify(newUser));
    navigate("/Post")
  }

  function handleCurrUser(currentUser) {
    setCurrUser(currentUser)
    localStorage.setItem("currentUser", JSON.stringify(currentUser))
  }

  function addNewPost(post) {
    const newId = Date.now();
    post.id = newId
    post.userId = currUser.id
    const updatedPosts = [post, ...postArray]
    setPostArray(updatedPosts)
    localStorage.setItem("posts", JSON.stringify(updatedPosts))
    console.log(post)
  }

  function deletePost(id) {
    const newArray = postArray.filter(p => p.id !== id);
    setPostArray(newArray);
    localStorage.setItem("posts", JSON.stringify(newArray))
  }

  return (
    <Routes>
      <Route path="/" element={<LoginPage
        users={users}
        handleCurrUser={handleCurrUser}
      />} />

      <Route path="/SignupPage" element={<SignupPage
        handleSignup={handleSignup}
      />} />

      <Route path="/Post" element={<ProtectedRoutes currentUser={currUser}>
        <Post
          currUser={currUser}
          postArray={postArray}
          setPostArray={setPostArray}
          deletePost={deletePost} />
      </ProtectedRoutes>} />

      <Route path="/Post/:postId" element={<ProtectedRoutes currentUser={currUser}>
        <SinglePost
          currUser={currUser}
          postArray={postArray}
          setPostArray={setPostArray}
          deletePost={deletePost} />
      </ProtectedRoutes>} />

      <Route path="/CreatePost" element={<ProtectedRoutes currentUser={currUser}>
        <CreatePost
          currUser={currUser}
          postArray={postArray}
          deletePost={deletePost}
          addNewPost={addNewPost} />
      </ProtectedRoutes>} />

      <Route path="/Profile" element={<ProtectedRoutes currentUser={currUser}>
        <Profile
          postArray={postArray}
          currUser={currUser}
          setCurrUser={setCurrUser}
          deletePost={deletePost} />
      </ProtectedRoutes>} />
    </Routes>
  );
}

export default App
