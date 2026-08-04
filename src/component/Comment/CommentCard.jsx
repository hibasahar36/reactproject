import { useFormik } from "formik";
import * as Yup from "yup"
import styles from "./CommentCard.module.css"
import { useNavigate } from "react-router-dom";
function CommentCard(props) {

    const navigate = useNavigate()

    const formik = useFormik({
        initialValues: {
            body: ''
        },
        validationSchema: Yup.object({
            body: Yup.string().required("Required")
        }),
        onSubmit: values => {
            props.updatedComment(values.body)
        }
    })

    return (
        <div className={styles.commentCard}>

            <div className={styles.postMetadata}>
                <p>{props.c.name}</p>
            </div>

            <div className={styles.commentBody}>
                <p>{props.c.body}</p>
            </div>

            <div className={styles.commentFooter}>
                {props.c.email === props.currUser.email &&
                    <>
                        <button onClick={() => props.edit(props.c.id)}>Edit</button>
                        <button className="delete-btn" onClick={() => props.deleteComment(props.c.id)}>Delete</button>
                    </>
                }

                {(props.editingCommentId === props.c.id && props.editComment) && (

                    <form onSubmit={formik.handleSubmit}>
                        <label>Comment:</label>
                        <InputFeild
                            feildName={"body"}
                            type={"text"}
                            handleChange={formik.handleChange}
                            handleBlur={formik.handleBlur}
                            value={formik.values.body}
                            error={formik.touched.body && formik.errors.body}
                            errorMessage={formik.errors.body}
                        />
                        <button type="submit" >Save</button>
                    </form>
                )}
            </div>
        </div >
    );
}

export default CommentCard;