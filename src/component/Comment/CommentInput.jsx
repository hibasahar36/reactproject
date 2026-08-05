import styles from "./CommentInput.module.css";
import InputFeild from "../Signup/InputFeild"
import { useFormik } from "formik";
import * as Yup from "yup"

function CommentInput(props) {

    function handlePostClick(body) {
        props.postComment(body)
        formik.resetForm()
    }

    const formik = useFormik({
        initialValues: {
            body: '',
        },
        validationSchema: Yup.object({
            body: Yup.string().required("Required")
        }),
        onSubmit: (values) => {
            handlePostClick(values.body)
        }
    })

    return (
        <form onSubmit={formik.handleSubmit} className={styles.commentInputContainer}>
            <label className={styles.commentLabel}>Comment:</label>
            <InputFeild
                feildName={"body"}
                type={"text"}
                handleChange={formik.handleChange}
                handleBlur={formik.handleBlur}
                value={formik.values.body}
                error={formik.touched.body && formik.errors.body}
                errorMessage={formik.errors.body}
                placeholder="Write a comment..."
            />

            <div className={styles.commentButtonGroup}>
                <button type="submit" className={styles.btnPrimary}>Post</button>
            </div>
        </form>
    );
}

export default CommentInput;