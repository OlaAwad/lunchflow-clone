import styles from './StepCard.module.css'

function StepCard({icon, title, description}){
    return(
        <div className={styles.step}>
            <div className={styles.icon}>{icon}</div>
            <h3>{title} </h3>
            <p>{description} </p>
        </div>
    )
}

export default StepCard;