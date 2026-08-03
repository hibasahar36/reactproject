import SignupForm from "./SignupForm";
import styles from "./SignupPage.module.css";

function SignupPage(props) {
    return (
        <div className={styles.pageLayout}>
            <SignupForm handleSignup={props.handleSignup} />
        </div>
    );
}
export default SignupPage