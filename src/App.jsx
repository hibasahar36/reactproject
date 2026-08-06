import { Routes, Route, useNavigate, useLocation } from "react-router-dom"
import { useCallback, useState } from "react"
import LoginPage from "./component/Login/LoginPage"
import SignupPage from "./component/Signup/SignupPage"
import Post from "./component/Post/Post"
import Comment from "./component/Comment/Comment"
import CreatePost from "./component/MyPost/CreatePost"
import Profile from "./component/ProfilePage/Profile"
import ProtectedRoutes from "./component/ProtectedRoutes/ProtectedRoutes"
import PublicRoutes from "./component/PublicRoutes/PublicRoutes"
import SinglePost from "./component/SinglePost/SinglePost"
import NotFound from "./component/NotFound/NotFound"
import Nav from "./component/Navbar/Nav"

function App() {
  const [users, setUsers] = useState(() => { return JSON.parse(localStorage.getItem("users")) || [] });

  const [currUser, setCurrUser] = useState(() => { return JSON.parse(localStorage.getItem("currentUser")) || null });

  const [postArray, setPostArray] = useState(() => { return JSON.parse(localStorage.getItem("posts")) || [] });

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

  const handleCurrUser = useCallback((currentUser) => {
    setCurrUser(currentUser)
    localStorage.setItem("currentUser", JSON.stringify(currentUser))
  }, [])

  function addNewPost(post) {
    const newId = Date.now();
    post.id = newId
    post.userId = currUser.id
    const updatedPosts = [post, ...postArray]
    setPostArray(updatedPosts)
    localStorage.setItem("posts", JSON.stringify(updatedPosts))
  }

  const deletePost = useCallback((id) => {
    const newArray = postArray.filter(p => p.id !== id);
    setPostArray(newArray);
    localStorage.setItem("posts", JSON.stringify(newArray))
  }, [])

  const postProps = {
    currUser,
    postArray,
    deletePost,
    setCurrUser,
  }

  const location = useLocation()

  const hideNav = location.pathname === "/" || location.pathname === "/SignupPage"

  return (
    <>
      {!hideNav && <Nav currUser={currUser} setCurrUser={setCurrUser} />}
      <Routes>
        <Route path="/" element={
          <PublicRoutes currentUser={currUser}>
            <LoginPage
              users={users}
              handleCurrUser={handleCurrUser}
            />
          </PublicRoutes>
        } />

        <Route path="/SignupPage" element={
          <PublicRoutes currentUser={currUser} >
            <SignupPage
              handleSignup={handleSignup}
            />
          </PublicRoutes>
        } />

        <Route path="/Post" element={<ProtectedRoutes currentUser={currUser}>
          <Post
            {...postProps}
            setPostArray={setPostArray} />
        </ProtectedRoutes>} />

        <Route path="/Post/:postId" element={<ProtectedRoutes currentUser={currUser}>
          <SinglePost
            {...postProps}
            setPostArray={setPostArray} />
        </ProtectedRoutes>} />

        <Route path="/CreatePost" element={<ProtectedRoutes currentUser={currUser}>
          <CreatePost
            {...postProps}
            setPostArray={setPostArray}
            addNewPost={addNewPost} />
        </ProtectedRoutes>} />

        <Route path="/Profile" element={<ProtectedRoutes currentUser={currUser}>
          <Profile
            {...postProps}
            setCurrUser={setCurrUser} />
        </ProtectedRoutes>} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App
