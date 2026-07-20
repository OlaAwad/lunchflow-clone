import styles from "./HeroSection.module.css";
import Container from "../../components/Container/Container";
import { Link } from "react-router-dom";
import USFlag from "../../assets/icons/us-flag-icon.svg";
import CAFlag from "../../assets/icons/ca-flag-icon.svg";
import BRFlag from "../../assets/icons/br-flag-icon.svg";
import EUFlag from "../../assets/icons/eu-flag-icon.svg";
import UKFlag from "../../assets/icons/uk-flag-icon.svg";
import CoinIcon from "../../assets/icons/coin-icon.svg";
import LinearIcon from "../../assets/icons/linear-icon.svg";
import SheetsIcon from "../../assets/icons/google-sheets-icon.svg";
import SureIcon from "../../assets/icons/sure-icon.svg";
import CsvIcon from "../../assets/icons/csv-icon.svg";
import CodeIcon from "../../assets/icons/code-icon.svg";
import BotIcon from "../../assets/icons/bot-icon.svg";

function HeroSection() {
  return (
    <section className={styles.hero}>
      <Container>
        <div className={styles.heroContent}>
          <div className={styles.heroImage}>
            <div className={styles.flowWrapper}>
              <div className={styles.flowContainer}>
                <div className={styles.gradientTrackBg}></div>
                {/* left part */}
                <div className={styles.sourcesSide}>
                  <div className={styles.iconCircle}>
                    <img src={USFlag} alt="US" />
                  </div>
                  <div className={styles.iconCircle}>
                    <img src={CAFlag} alt="CA" />
                  </div>{" "}
                  <div className={styles.iconCircle}>
                    <img src={BRFlag} alt="BR" />
                  </div>{" "}
                  <div className={styles.iconCircle}>
                    <img src={EUFlag} alt="EU" />
                  </div>{" "}
                  <div className={styles.iconCircle}>
                    <img src={UKFlag} alt="UK" />
                  </div>
                </div>
                {/* middle part */}
                <div className={styles.trackLine}>
                  <span className={`${styles.dot} ${styles.dot1}`}></span>
                  <span className={`${styles.dot} ${styles.dot2}`}></span>
                  <span className={`${styles.dot} ${styles.dot3}`}></span>
                </div>
                {/* right part */}
                <div className={styles.destinationsSide}>
                  <div className={styles.destRow}>
                    <div className={styles.iconCircle}>
                      <img src={CoinIcon} alt="Coin" />
                    </div>
                    <div className={styles.iconCircle}>
                      <img src={LinearIcon} alt="Linear" />
                    </div>
                    <div className={styles.iconCircle}>
                      <img src={SheetsIcon} alt="Sheets" />
                    </div>
                  </div>
                  <div className={styles.destRow}>
                    <div className={styles.iconCircle}>
                      <img src={SureIcon} alt="Sure" />
                    </div>
                    <div className={styles.iconCircle}>
                      <img src={CsvIcon} alt="CSV" />
                    </div>
                    <div className={styles.iconCircle}>
                      <img src={CodeIcon} alt="Code" />
                    </div>
                    <div className={styles.iconCircle}>
                      <img src={BotIcon} alt="Bot" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.heroHeading}>
            Your financial data, ready for anything.
          </div>
          <div className={styles.heroDescription}>
            Budget in Lunch Money. Ask Claude about your money. Power your
            fintech. Lunch Flow unifies banks, brokerages, and every major
            aggregator behind one API -- so you always start with clean data,
            wherever you're going.
          </div>
          <div className={styles.heroBtns}>
            <Link to="/" className={styles.freeBtn}>
              Start free 7-day trial
            </Link>
            <Link to="/coverage" className={styles.coverageBtn}>
              View Coverage
            </Link>
          </div>
          <div className={styles.heroLovedBy}>Loved by many</div>
        </div>
      </Container>
    </section>
  );
}

export default HeroSection;
