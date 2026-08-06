import { useNavigate } from "react-router-dom";
import styles from "./NotFound.module.css"

function NotFound() {
    const navigate = useNavigate();

    return (
        <div className={styles.NotFound} >
            <h1>404</h1>
            <h2>Page Not Found</h2>
            <p>The page you're looking for doesn't exist.</p>

            <button onClick={() => navigate("/")}>
                Go to Login
            </button>
        </div>
    );
}

export default NotFound;