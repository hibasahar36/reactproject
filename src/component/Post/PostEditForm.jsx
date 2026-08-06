import { useFormik } from "formik";
import * as Yup from "yup";
import InputFeild from "../Signup/InputFeild";
import styles from "./PostEditForm.module.css"
function PostEditForm(props) {

    const formik = useFormik({
        initialValues: {
            title: props.p.title,
            body: props.p.body,
        },
        validationSchema: Yup.object({
            title: Yup.string()
                .required("Title is required"),
            body: Yup.string()
                .required("Body is required"),
        }),
        onSubmit: (values) => {
            const updatedArray = props.postArray.map(post => {
                if (post.id === props.p.id) {
                    return {
                        ...post,
                        title: values.title,
                        body: values.body
                    };
                }
                return post;
            });
            props.setPostArray(updatedArray);
            localStorage.setItem("posts", JSON.stringify(updatedArray));
            props.closeEdit()
        }
    })
    const feilds = [
        { name: "title", type: "text" },
        { name: "body", type: "text" }
    ]
    return (
        <form className={styles.formContainer} onSubmit={formik.handleSubmit} >
            <h2 className={styles.header}>Edit Post</h2>
            <label>Title</label>

            <InputFeild
                feildName="title"
                type="text"
                handleChange={formik.handleChange}
                handleBlur={formik.handleBlur}
                value={formik.values.title}
                error={formik.touched.title && formik.errors.title}
                errorMessage={formik.errors.title} />
            <label>Body</label>
            <textarea
                name="body"
                value={formik.values.body}
                onChange={formik.handleChange}

            />

            <div className={styles.buttons}>
                <button className={styles.saveBtn} type="submit">Save</button>
                <button className={styles.cancelBtn} onClick={() => { props.closeEdit() }}>Cancel</button>
            </div>
        </form>
    );
}
export default PostEditForm