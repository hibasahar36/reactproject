import styles from "./DeleteConfirmation.module.css";

function DeleteConfirmation(props) {

    function confirm() {
        props.deletePost(props.p.id)
        props.closeModal()
    }
    
    return (
        <div className={styles.overlay}>
            <div className={styles.confirmationContainer}>
                <p>Do you want to delete this post?</p>

                <div className={styles.buttonContainer}>
                    <button
                        className={styles.deletebtn}
                        onClick={confirm}>
                        Delete
                    </button>

                    <button
                        className={styles.cancelbtn}
                        onClick={props.closeModal}
                    >
                        Cancel
                    </button>
                </div>
            </div>
        </div>
    );
}

export default DeleteConfirmation;