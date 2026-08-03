
import LoginForm from "./LoginForm";
import styles from "./LoginPage.module.css";

function LoginPage(props) {
    return (
        <div className={styles.pageLayout}>
            <LoginForm users={props.users} handleCurrUser={props.handleCurrUser} />
        </div>
    );
}
export default LoginPage

