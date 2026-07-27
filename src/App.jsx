import { Routes, Route, useNavigate } from "react-router-dom"
import { useState } from "react"
import Login from "./component/Login/Login"
import Signup from "./component/Signup/Signup"
import Post from "./component/Post/Post"
import Comment from "./component/Comment/Comment"
import CreatePost from "./component/CreatePost/CreatePost"
import Profile from "./component/ProfilePage/Profile"

function App() {
  const [users, setUsers] = useState([])
  const [currUser, setCurrUser] = useState({})
  const [postArray, setPostArray] = useState([])

  const navigate = useNavigate()

  function handleSignup(user) {
    if (user.email === "" || !user.email.includes("@") || !user.email.includes(".")) {
      alert("invalid email")
    }
    else if (user.password.length < 8) {
      alert("password must be atleast 8 character long")
    }
    else {
      const userId = 100 + users.length + 1
      const newUser = {
        id: userId,
        ...user
      }
      setUsers([...users, newUser])
      setCurrUser(newUser)
      console.log(newUser)
      navigate("/Post")
    }
  }

  function handleCurrUser(currentUser) {
    setCurrUser(currentUser)
    console.log(currUser)
  }

  return (
    <Routes>
      <Route path="/" element={<Login users={users} handleCurrUser={handleCurrUser} />} />
      <Route path="/Signup" element={<Signup handleSignup={handleSignup} />} />
      <Route path="/Post" element={<Post currUser={currUser} postArray={postArray} setPostArray={setPostArray} />} />
      <Route path="/CreatePost" element={<CreatePost currUser={currUser} postArray={postArray} setPostArray={setPostArray} />} />
      <Route path="/Profile" element={<Profile postArray={postArray} name={currUser.name} email={currUser.email} />} />
    </Routes>
  );
}

export default App
