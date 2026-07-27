import { useState } from "react"
import { BrowserRouter, Routes, useNavigate } from "react-router-dom"
import Signup from "../Signup/Signup"
import Post from "../Post/Post"
import "./Login.css"
import loginImg from "../../assets/login-img.jpeg";

function Login(props) {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')


    function handleEmailChange(e) {
        setEmail(e.target.value)
    }

    function handlePasswordChange(e) {
        setPassword(e.target.value)
    }

    let currentUser = ''
    const navigate = useNavigate()

    function handleLogin() {
        const found = props.users.find(user => user.name === name && user.email === email && user.password === password)
        if (found === undefined) {
            alert("User does not exist. Sign up to continue")
        }
        else {
            navigate("/Post")
            currentUser = {
                name: found.name,
                email: found.email
            }
        }
    }
    function handleSignin() {
        navigate("/Signup")
    }
    const handleClick = () => {
        handleLogin();
        props.handleCurrUser(currentUser);
    };


    return (
        <div className="login-section">
            <div className="loginleft">
                <form >
                    <h1>Login</h1>
                    <label>Email:
                        <input type="text" value={email} onChange={handleEmailChange} placeholder="Enter your Email" />
                    </label>
                    <label>Password:
                        <input type="password" value={password} onChange={handlePasswordChange} placeholder="Enter your Password" />
                    </label>
                    <div className="buttons">
                        <button onClick={handleClick}>LogIn</button>
                        <button onClick={handleSignin}>SignUp</button>
                    </div>
                </form>
            </div>
            <div className="loginright">
                <img src={loginImg} alt="login-img" className="login-img" />
            </div>
        </div>
    )
}

export default Login

