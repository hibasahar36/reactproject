import { useNavigate } from "react-router-dom";
import InputFeild from "../Signup/InputFeild"
import { useFormik } from "formik"
import * as Yup from "yup"
import styles from "./LoginForm.module.css";
import { NavLink as Link, useLocation } from "react-router-dom";

function LoginForm(props) {

    const navigate = useNavigate()

    const formik = useFormik({
        initialValues: {
            email: '',
            password: '',
        },
        validationSchema: Yup.object({
            email: Yup.string()
                .email("Invalid email")
                .required("Email is required"),
            password: Yup.string()
                .required("password is required"),
        }),
        onSubmit: (values, actions) => {
            const found = props.users.find(user => user.email === values.email && user.password === values.password)
            if (!found) {
                actions.setFieldError("password", "Invalid email or password")
            }
            else {
                const currentUser = {
                    id: found.id,
                    name: found.name,
                    email: found.email,
                    joined: found.joined,
                }
                props.handleCurrUser(currentUser)
                actions.resetForm();
                navigate("/Post")
            }
        }
    })

    const feilds = [
        { name: "email", type: "text" },
        { name: "password", type: "password" }]

    return (
        <form className={styles.formCard} onSubmit={formik.handleSubmit}>
            <div className={styles.formHeader}>
                <h1 className={styles.title}>Log In</h1>
                <span className={styles.subtitle}>Please enter your details</span>
            </div>
            {feilds.map(feild => (
                <InputFeild
                    key={feild.name}
                    feildName={feild.name}
                    type={feild.type}
                    handleChange={formik.handleChange}
                    handleBlur={formik.handleBlur}
                    value={formik.values[feild.name]}
                    error={formik.touched[feild.name] && formik.errors[feild.name]}
                    errorMessage={formik.errors[feild.name]}
                />)
            )}
            <div className={styles.LoginButton}><button type="submit">Log in</button></div>
            <p className={styles.linkPara}>
                Don't have an account? <Link to="/SignupPage">Sign up</Link>
            </p>
        </form>
    );

}
export default LoginForm