import { useFormik } from "formik";
import * as Yup from "yup"
import InputFeild from "../Signup/InputFeild";

function EditCommentForm(props) {
    const formik = useFormik({
        initialValues: {
            body: props.body
        },
        validationSchema: Yup.object({
            body: Yup.string().required("Required")
        }),
        onSubmit: values => {
            props.updatedComment(props.id, values.body)
        }
    })

    return (
        <form onSubmit={formik.handleSubmit}>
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
    );

}
export default EditCommentForm