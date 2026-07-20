import styles from "./Destinations.module.css";
import { Link } from "react-router-dom";
import Container from "../../components/Container/Container";

function Destinations() {
  return (
    <section className={styles.destinations}>
      <Container>
        <div className={styles.content}>
          <div className={styles.left}>
            <div className={styles.header}>
              <h2>Multiple Destinations</h2>
              <p>
                Keep your transactions synced automatically with the tools you
                love.
              </p>
            </div>
            <div className={styles.tools}>
              <Link to="/" className={styles.tool}>
                <span>Icon</span>
                <span>Lunch Money</span>
              </Link>

              <Link to="/" className={styles.tool}>
                <span>Icon</span>
                <span>Actual Budget</span>
              </Link>
              <Link to="/" className={styles.tool}>
                <span>Icon</span>
                <span>Google Sheets</span>
              </Link>
              <Link to="/" className={styles.tool}>
                <span>Icon</span>
                <span>YNAB</span>
              </Link>
              <Link to="/" className={styles.tool}>
                <span>Icon</span>
                <span>Sure</span>
              </Link>
              <Link to="/" className={styles.tool}>
                <span>Icon</span>
                <span>MCP</span>
              </Link>
            </div>
            <Link to="/" className={styles.integrationsBtn}>
              <span>View all integrations</span>
            </Link>
          </div>
          <div className={styles.right}>
            <img src="https://placehold.co/600x300" alt="Dashboard" />
          </div>
        </div>
      </Container>
    </section>
  );
}

export default Destinations;
