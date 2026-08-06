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
                .oneOf([Yup.ref("password")], "Password must match")
        }),
        onSubmit: (values, actions) => {
            const savedUser = JSON.parse(localStorage.getItem("users")) || []
            const isUsed = savedUser.some(user => user.email === values.email)
            if (isUsed) {
                actions.setFieldError("email", "This eamil is already registered")
                actions.resetForm
            }
            const user = {
                name: values.name,
                email: values.email,
                password: values.password,
            };
            props.handleSignup(user)
            resetForm();
        },
    })

    const feilds = [{ name: "name", type: "text" },
    { name: "email", type: "text" },
    { name: "password", type: "password" },
    { name: "confirmPassword", type: "password" }
    ]

    return (
        <form className={styles.formCard} onSubmit={formik.handleSubmit}>
            <h1 className={styles.title}>Sign Up</h1>
            <span className={styles.subtitle}>Please enter your details</span>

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
                />
            )
            )}

            <div className={styles.singupButton}><button type="submit">SignUp</button></div>

        </form>
    );

}
export default SignupForm