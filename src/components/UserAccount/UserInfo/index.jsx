import styles from './UserInfo.module.sass'

function UserInfo({
    firstName,
    lastName,
    ballance,
    outputHandler,
    switchEditMode
}) {
    return (
        <div className={styles.userProperties}>
            <p className={styles.userProperty}>
                <span className={styles.userKey}>Name</span>
                <span>{firstName}</span>
            </p>
            <p className={styles.userProperty}>
                <span className={styles.userKey}>Surname</span>
                <span>{lastName}</span>
            </p>
            <p className={styles.userProperty}>
                <span className={styles.userKey}>Ballance</span>
                <span>{ballance}</span>
                <button onClick={outputHandler} className={styles.outputBtn}>Output</button>
            </p>
            <button onClick={switchEditMode}>Edit</button>
        </div>
    )
}

export default UserInfo;