import styles from "./InputFeild.module.css";
import { memo } from "react"

function InputFeild(props) {

    return (
        <>
            <input
                placeholder={props.placeholder || props.feildName}
                className={styles.input}
                id={props.feildName}
                name={props.feildName}
                type={props.type}
                onChange={props.handleChange}
                onBlur={props.handleBlur}
                value={props.value}
            />
            {props.error ? <div className={styles.errorText}>{props.errorMessage}</div> : null}
        </>
    );

}
export default memo(InputFeild)