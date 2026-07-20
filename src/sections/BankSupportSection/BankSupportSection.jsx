import styles from "./BankSupportSection.module.css";
import { Link } from "react-router-dom";
import Container from "../../components/Container/Container";

function BankSupportSection() {
  return (
    <section className={styles.globalBank}>
      <Container>
        <div className={styles.content}>
          <div className={styles.imageContainer}>
            <img
              src="https://placehold.co/600x300"
              alt="Global Bank Support"
            />
          </div>
          <div className={styles.header}>
            <div>
              <h2>Global Bank Support</h2>
              <p>
                Sync from banks in the US, Canada, Brazil, EU, UK, and Asia.
              </p>
            </div>
            <Link to="/" className={styles.coverageBtn}>
              View Coverage
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default BankSupportSection;
