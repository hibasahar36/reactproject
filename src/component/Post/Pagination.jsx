import styles from "./Pagination.module.css"
function Pagination(props) {
    let pages = []
    for (let i = 1; i <= Math.ceil(props.totalPost / props.postsPerPage); i++) {
        pages.push(i)
    }
    return (
        <div className={styles.PaginationContainer}>
            {pages.map((page, index) => {
                return <button key={index}
                    className={page === props.currPage ? `${styles.PaginationButton} ${styles.active}` : styles.PaginationButton}
                    onClick={() => {
                        props.setCurrPage(page); window.scrollTo({
                            top: 0,
                            behavior: 'smooth'
                        })
                    }}>
                    {page}</button>
            }
            )}
        </div>
    )
}

export default Pagination