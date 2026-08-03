import { useFormik } from "formik";
import * as Yup from "yup"
import InputFeild from "../Signup/InputFeild";
import { useNavigate } from "react-router-dom";
import { IoPaperPlane } from 'react-icons/io5';
import styles from "./CreatePostForm.module.css"

function CreatePostForm(props) {

    const postArray = props.postArray
    const navigate = useNavigate()

    function createPost(value) {
        const post = {
            title: value.title,
            body: value.body,
            userId: props.currUser.id,
            userName: props.currUser.name,
            created: Date.now(),
        }
        props.addNewPost(post)
        navigate("/Post")
    }

    function cancelPost(values) {
        formik.resetForm()
    }

    const formik = useFormik({
        initialValues: {
            title: '',
            body: '',
        },
        validationSchema: Yup.object({
            title: Yup.string().required("Required"),
            body: Yup.string().required("Required"),
        }),
        onSubmit: (values) => {
            createPost(values)
        }
    })

    return (
        <>

            <form onSubmit={formik.handleSubmit} className={styles.createFormContainer}>
                <div className={styles.formHeader}>
                    <h1>Create New Post</h1>
                    <p>Share something with the community.</p>
                </div>

                <InputFeild
                    feildName={"title"}
                    type={"text"}
                    handleChange={formik.handleChange}
                    handleBlur={formik.handleBlur}
                    value={formik.values.title}
                    error={formik.touched.title && formik.errors.title}
                    errorMessage={formik.errors.title}
                    placeholder="Enter a title..."
                />
                <textarea
                    className={styles.textarea}
                    id="body"
                    name="body"
                    rows={5}
                    placeholder="What's on your mind?"
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.body}
                />
                {formik.touched.body && formik.errors.body ? (
                    <div className={styles.errorText}>{formik.errors.body}</div>
                ) : null}
                <div className={styles.createPostFooter}>
                    <button type="button" className={styles.cancelBtn} onClick={cancelPost}>Cancel</button>
                    <button type="submit" className={styles.postBtn}><IoPaperPlane /> Post</button>
                </div>
            </form>
        </>
    );

}
export default CreatePostForm