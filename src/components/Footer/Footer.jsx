import styles from "./Footer.module.css";
import Container from "../Container/Container";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLinkedinIn } from "@fortawesome/free-brands-svg-icons";
import { faYoutube } from "@fortawesome/free-brands-svg-icons";
import { faXTwitter } from "@fortawesome/free-brands-svg-icons";
import { faDiscord } from '@fortawesome/free-brands-svg-icons';

function Footer() {
  const footerSections = [
    {
      title: "Product",
      links: [
        { label: "Story", to: "#" },
        { label: "Coverage", to: "coverage" },
        { label: "Testimonials", to: "#" },
        { label: "Pricing", to: "#" },
        { label: "Changelog", to: "#" },
        { label: "Roadmap", to: "#" },
        { label: "Affiliate Program", to: "#" },
      ],
    },
    {
      title: "Destinations",
      links: [
        { label: "Lunch Money", to: "#" },
        { label: "Actual Budget", to: "#" },
        { label: "Google Sheets", to: "#" },
        { label: "Sure", to: "#" },
        { label: "YNAB", to: "#" },
        { label: "CSV / OFX", to: "#" },
        { label: "API", to: "#" },
        { label: "MCP", to: "#" },
        { label: "All Integrations", to: "#" },
      ],
    },
    {
      title: "Compare",
      links: [
        { label: "SimpleFin", to: "#" },
        { label: "GoCardless", to: "#" },
      ],
    },
    {
      title: "Support",
      links: [
        { label: "Documentation", to: "#" },
        { label: "Feedback", to: "#" },
        { label: "Contact", to: "#" },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Privacy", to: "#" },
        { label: "Terms", to: "#" },
        { label: "Cookies", to: "#" },
        { label: "Acceptable Use", to: "#" },
      ],
    },
  ];
  return (
    <footer className={styles.footer}>
      <Container>
          <div className={styles.linksGrid}>
            {footerSections.map((section, idx) => (
              <div className={styles.column} key={idx}>
                <h4 className={styles.columnTitle}>{section.title} </h4>
                <ul className={styles.linksList}>
                  {section.links &&
                    section.links.map((link, lIdx) => (
                      <li key={lIdx}>
                        <Link to={link.to} className={styles.link}>
                          {link.label}
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </div>
          <hr className={styles.divider} />

          <div className={styles.footerBottom}>
            <p className={styles.copyright}>
              &copy; 2026 Lunch Flow. Built with
              <span className={styles.heart}>❤️</span> by <strong>Amr</strong>
            </p>

            <div className={styles.socialIcons}>
              <a href="#" aria-label="LinkedIn" className={styles.socialLink}>
                <FontAwesomeIcon icon={faLinkedinIn} size="1xl" />
              </a>
              <a href="#" aria-label="YouTube" className={styles.socialLink}>
                <FontAwesomeIcon icon={faYoutube} size="1xl" />
              </a>
              <a
                href="#"
                aria-label="Twitter / X"
                className={styles.socialLink}
              >
                <FontAwesomeIcon icon={faXTwitter} size="1xl" />
              </a>
              <a href="#" aria-label="Discord" className={styles.socialLink}>
               <FontAwesomeIcon icon={faDiscord} size="1xl"  />
              </a>
            </div>
          </div>
      </Container>
    </footer>
  );
}

export default Footer;
