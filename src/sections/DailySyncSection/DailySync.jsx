import styles from './DailySync.module.css'
import Container from "../../components/Container/Container";

function DailySync(){
      console.log("DailySync Rendered");

    return(
        <section className={styles.dailysync}>
            <Container>
        <div className={styles.content}>
          <div className={styles.imageContainer}>
            <img
              src="https://placehold.co/600x300"
              alt="Daily Sync"
            />
          </div>
          <div className={styles.header}>
            <div>
              <h2>Automatic Daily Sync</h2>
              <p>
                Your transactions and balances are updated automatically—no manual work.
              </p>
            </div>
           
          </div>
        </div>
      </Container>
        </section>
    )
}

export default DailySync;