import styles from "./HowItWorks.module.css";
import Container from "../../components/Container/Container";
import StepCard from "../../components/StepCard/StepCard";
import { FaArrowRight } from "react-icons/fa6";
import { Link } from "react-router-dom";

function HowItWorks() {
  return (
    <section className={styles.howItWorks}>
      <Container>
        <div className={styles.contentWrapper}>
          <div className={styles.header}>
            <h2>How it works</h2>
            <p>
              Connect your bank accounts to your favorite budgeting tools in
              three simple steps.
            </p>
          </div>

          <div className={styles.steps}>
            <StepCard
              icon="bank"
              title="1. Connect your banks"
              description="Choose from thousands of supported banks and connect securely using open banking"
            ></StepCard>
            <FaArrowRight className={styles.arrow} />
            <StepCard
              icon="destination"
              title="2. Choose your destination"
              description="Connect to your favorite budgeting apps, spreadsheets, or other tools."
            />

            <FaArrowRight className={styles.arrow} />

            <StepCard
              icon="sync"
              title="3. Automatic syncing"
              description="Your transactions and balances are automatically updated daily!"
            />
          </div>

          <Link to="/" className={styles.trialBtn}>
            Start your free trial
          </Link>
        </div>
      </Container>
    </section>
  );
}

export default HowItWorks;
