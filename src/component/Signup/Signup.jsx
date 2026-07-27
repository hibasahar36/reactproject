import { useState } from "react"
import "./Signup.css"
import loginImg from "../../assets/login-img.jpeg";

function Signup(prop) {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setCofirmPassword] = useState('')

    function handleNameChange(e) {
        setName(e.target.value)
    }

    function handleEmailChange(e) {
        setEmail(e.target.value)
    }

    function handlePasswordChange(e) {
        setPassword(e.target.value)
    }

    function handleConfirmPasswordChange(e) {
        setCofirmPassword(e.target.value)
    }


    function handleSignUp(e) {
        e.preventDefault()
        const user = {
            name: name,
            email: email,
            password: password,
        }
        prop.handleSignup(user)
    }


    return (
        <div className="signup-section">
            <div className="signup-left">
                <img src={loginImg} alt="login-img" className="login-img" />
            </div>
            <div className="signup-right">
                <form>
                    <h1>Sign Up</h1>
                    <label>
                        Name:
                        <input type="text" value={name} onChange={handleNameChange} />
                    </label>
                    <label>Email:
                        <input type="text" value={email} onChange={handleEmailChange} />
                    </label>
                    <label>Password:
                        <input type="password" value={password} onChange={handlePasswordChange} />
                    </label>
                    <label>Confirm Password:
                        <input type="password" value={confirmPassword} onChange={handleConfirmPasswordChange} />
                    </label>

                    <div className="buttons">
                        <button onClick={handleSignUp}>Sign Up</button>
                    </div>
                </form>
            </div>
        </div >
    );
}

export default Signup