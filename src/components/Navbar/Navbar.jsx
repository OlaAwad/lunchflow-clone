import { Link } from "react-router-dom";
import styles from "./Navbar.module.css";
import { RxHamburgerMenu } from "react-icons/rx";
import { useState } from "react";
import { IoClose } from "react-icons/io5";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className={styles.navbar}>
      <div className={styles.navContent}>
        <Link
          to="/"
          className={styles.logo}
          onClick={() => setIsMenuOpen(false)}
        >
          <div className={styles.logoIcon}>
            <div className={styles.circleOne}></div>

            <span className={styles.logoLetter}>F</span>
          </div>

          <span className={styles.logoText}>Lunch Flow</span>
        </Link>
        <div
          className={`${styles.navNavigation} ${isMenuOpen ? styles.menuOpen : ""}`}
        >
          <ul className={styles.navLinks}>
            <li>
              <Link to="/" onClick={() => setIsMenuOpen(false)}>
                Integrations
              </Link>
            </li>

            <li>
              <Link to="/coverage" onClick={() => setIsMenuOpen(false)}>
                Coverage
              </Link>
            </li>

            <li>
              <Link to="/" onClick={() => setIsMenuOpen(false)}>
                Testimonials
              </Link>
            </li>

            <li>
              <Link to="/" onClick={() => setIsMenuOpen(false)}>
                Pricing
              </Link>
            </li>

            <li>
              <Link to="/" onClick={() => setIsMenuOpen(false)}>
                Story
              </Link>
            </li>

            <li>
              <Link to="/" onClick={() => setIsMenuOpen(false)}>
                Changelog
              </Link>
            </li>
          </ul>

          <div className={styles.navActions}>
            <Link
              to="/"
              className={styles.loginBtn}
              onClick={() => setIsMenuOpen(false)}
            >
              Log In
            </Link>

            <Link
              to="/"
              className={styles.trialBtn}
              onClick={() => setIsMenuOpen(false)}
            >
              Start free trial
            </Link>
          </div>
        </div>
        <button
          className={styles.menuBtn}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <IoClose size={24} /> : <RxHamburgerMenu size={24} />}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
