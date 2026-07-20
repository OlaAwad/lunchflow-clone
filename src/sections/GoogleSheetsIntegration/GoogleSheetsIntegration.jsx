import styles from "./GoogleSheetsIntegration.module.css";
import Container from "../../components/Container/Container";

function GoogleSheetsIntegration() {
  return (
    <section className={styles.googleSheets}>
      <Container>
        <div className={styles.videoWrapper}>
          <div className={styles.videoCard}>
            <iframe
              width="100%"
              height="790"
              src="https://www.youtube.com/embed/sxqjMcLG9yE"
              title="Google Sheets Integration"
              frameborder="0"
              allowFullScreen
              style={{ borderRadius: "12px" }}
            ></iframe>
          </div>
        </div>
        <p className={styles.description}>
          Watch how easy it is to connect your bank accounts to your favorite
          budgeting tools.
        </p>
      </Container>
    </section>
  );
}

export default GoogleSheetsIntegration;
