import styles from "./BuiltForYoy.module.css";
import Container from "../../components/Container/Container";
import { Link } from "react-router-dom";

function BuiltForYou() {
  return (
    <section className={styles.builtForYou}>
      <Container>
        <div className={styles.content}>
          <div className={styles.left}>
            <div className={styles.header}>
              <h2>Built for You</h2>
              <p>
                Lunch Flow is shaped by your feedback and ideas. We listen,
                build, and improve based on what matters most to you. If you
                need any help or feedback, I'm only a message away.
              </p>
            </div>
            <div className={styles.btns}>
              <Link to="/" className={styles.btn}>
                <span>Changelog</span>
              </Link>
              <Link to="/" className={styles.btn}>
                <span>Feedback Board</span>
              </Link>
              <Link to="/" className={styles.btn}>
                <span>Join Discord</span>
              </Link>
            </div>
          </div>
          <div className={styles.right}>
            <img src="https://placehold.co/600x300" alt="Built for you image" />
          </div>
        </div>
      </Container>
    </section>
  );
}

export default BuiltForYou;
