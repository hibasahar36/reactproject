import { useFormik } from "formik";
import * as Yup from "yup";
import InputFeild from "./InputFeild"
import styles from "./SignupForm.module.css";

function SignupForm(props) {
    const formik = useFormik({
        initialValues: {
            name: '',
            email: '',
            password: '',
            confirmPassword: '',
        },
        validationSchema: Yup.object({
            name: Yup.string()
                .max(10, "Name must be 10 characters or less")
                .required("Name is required"),
            email: Yup.string()
                .email("Invalid email")
                .required("Email is required"),
            password: Yup.string()
                .min(8, "Password must be 8 characters or longer")
                .required("Password is required"),
            confirmPassword: Yup.string()
                .required("Confirm Your Password")
                .oneOf([Yup.ref("password")])
        }),
        onSubmit: (values, actions) => {
            const savedUser = JSON.parse(localStorage.getItem("users")) || []
            const isUsed = savedUser.some(user => user.email === values.email)
            if (isUsed) {
                actions.setFieldError("email", "This eamil is already registered")
                return
            }
            const user = {
                name: values.name,
                email: values.email,
                password: values.password,
            };
            props.handleSignup(user)
        },
    })

    return (
        <form className={styles.formCard} onSubmit={formik.handleSubmit}>
            <h1 className={styles.title}>Sign Up</h1>
            <span className={styles.subtitle}>Please enter your details</span>

            <InputFeild
                feildName={"name"}
                type={"text"}
                handleChange={formik.handleChange}
                handleBlur={formik.handleBlur}
                value={formik.values.name}
                error={formik.touched.name && formik.errors.name}
                errorMessage={formik.errors.name}
            />

            <InputFeild
                feildName={"email"}
                type={"text"}
                handleChange={formik.handleChange}
                handleBlur={formik.handleBlur}
                value={formik.values.email}
                error={formik.touched.email && formik.errors.email}
                errorMessage={formik.errors.email}
            />

            <InputFeild
                feildName={"password"}
                type={"password"}
                handleChange={formik.handleChange}
                handleBlur={formik.handleBlur}
                value={formik.values.password}
                error={formik.touched.password && formik.errors.password}
                errorMessage={formik.errors.password}
            />

            <InputFeild
                feildName={"confirmPassword"}
                type={"password"}
                handleChange={formik.handleChange}
                handleBlur={formik.handleBlur}
                value={formik.values.confirmPassword}
                error={formik.touched.confirmPassword && formik.errors.confirmPassword}
                errorMessage={formik.errors.confirmPassword}
            />

            <div className={styles.singupButton}><button type="submit">SignUp</button></div>

        </form>
    );

}
export default SignupForm