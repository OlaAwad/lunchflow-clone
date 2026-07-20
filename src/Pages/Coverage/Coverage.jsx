import styles from "./Coverage.module.css";
import { useState } from "react";
import Container from "../../components/Container/Container";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

function CoveragePage() {
  const [searchQuery, setSearchQuery] = useState("");

  const providers = [
    {
      name: "GoCardless",
      logo: "https://www.lunchflow.app/providers/gocardless.png?dpl=dpl_94gEW64KhG3Nv95i6jKbgjtTov33",
    },
    {
      name: "MX",
      logo: "https://www.lunchflow.app/providers/mx.svg?dpl=dpl_94gEW64KhG3Nv95i6jKbgjtTov33",
    },
    {
      name: "Finicity",
      logo: "https://www.lunchflow.app/providers/finicity.png?dpl=dpl_94gEW64KhG3Nv95i6jKbgjtTov33",
    },
    {
      name: "pluggy",
      logo: "https://www.lunchflow.app/providers/pluggy.png?dpl=dpl_94gEW64KhG3Nv95i6jKbgjtTov33",
    },
    {
      name: "Akahu",
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQpXMCciD9DG27mW5vDMPrwnBMCI5el8SgreY1Ji40i3w&s",
    },
    {
      name: "Finverse",
      logo: "https://www.lunchflow.app/providers/finverse.svg?dpl=dpl_94gEW64KhG3Nv95i6jKbgjtTov33",
    },
    {
      name: "SnapTrade",
      logo: "https://www.lunchflow.app/providers/snaptrade.svg?dpl=dpl_94gEW64KhG3Nv95i6jKbgjtTov33",
    },
  ];

  const institutions = [
    {
      name: "United Nations Federal Credit Union",
      provider: "",
      logo: null,
      flags: [],
      countries: ["United States"],
    },
    {
      name: "Airwallex",
      provider: "GoCardless",
      logo: "https://cdn.brandfolder.io/3U97WPN6/at/pvwmsmjf9839kv4r7scxsb5/Airwallex_Logo_-_Icon_-_Orange.png",
      flags: ["🇳🇴", "🇸🇪", "🇫🇮"],
      countries: ["Norway"],
    },
    {
      name: "Aktia",
      provider: "GoCardless",
      logo: "https://logo.clearbit.com/aktia.fi",
      flags: ["🇫🇮"],
      countries: ["Finland"],
    },
    {
      name: "Monarch Financial",
      provider: "",
      logo: null,
      flags: [],
      countries: ["Finland"],
    },
    {
      name: "Alpha FX",
      provider: "GoCardless",
      logo: "https://logo.clearbit.com/alphagroup.com",
      flags: [],
      countries: ["Finland"],
    },
    {
      name: "Alxing-Brucker Genossenschaftsbank",
      provider: "GoCardless",
      logo: "https://logo.clearbit.com/vr.de",
      flags: [],
      countries: ["United Kingdom"],
    },
    {
      name: "American Express",
      provider: "GoCardless",
      logo: "https://logo.clearbit.com/americanexpress.com",
      flags: [],
      countries: ["United States"],
    },
  ];

  const filteredInstitutions = institutions.filter((ins) => {
    const matchesName = ins.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesProvider =
      ins.provider &&
      ins.provider.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCountry =
      ins.countries &&
      ins.countries.some((country) =>
        country.toLowerCase().includes(searchQuery.toLowerCase()),
      );
    return matchesName || matchesProvider || matchesCountry;
  });

  return (
    <>
      <Navbar></Navbar>
      <div className={styles.coverageWrapper}>
        <Container>
          <section className={styles.heroSection}>
            <h1 className={styles.title}>Find your institution</h1>
            <p className={styles.description}>
              25,000+ banks, brokerages, and credit unions across 40+ countries
              — connected through MX, GoCardless, Finicity, SnapTrade, and more.
              Search to see if yours is covered.
            </p>
          </section>

          <section className={styles.providersContainer}>
            {providers.map((p, index) => (
              <div key={index} className={styles.providersCard}>
                {p.logo ? (
                  <img
                    src={p.logo}
                    alt={`${p.name} logo`}
                    className={styles.provoderLogoImg}
                  />
                ) : (
                  <span className={styles.providerText}>{p.name} </span>
                )}
              </div>
            ))}
          </section>

          <div className={styles.searchWrapper}>
            <div className={styles.searchContainer}>
              <FontAwesomeIcon icon={faSearch} />
              <input
                type="text"
                className={styles.searchInput}
                placeholder="Search by bank name, country or provider..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className={styles.resultsWrapper}>
            {searchQuery.trim() === "" ? (
              <div className={styles.emptyState}>
                <div className={styles.largeSearchIconWrapper}>
                  <FontAwesomeIcon icon={faSearch} size="2xl" />
                </div>
                <p className={styles.emptyStateText}>
                  Type something to search for a bank, country or provider.
                </p>
              </div>
            ) : (
              <div className={styles.resultsGrid}>
                {filteredInstitutions.length > 0 ? (
                  filteredInstitutions.map((ins, index) => (
                    
                    <div key={index} className={styles.institutionCard}>
                      <div className={styles.logoWrapper}>
                        <img
                          src={ins.logo}
                          alt={ins.name}
                          className={styles.insLogo}
                        />
                      </div>

                      <h3 className={styles.insName}> {ins.name} </h3>

                      {ins.provider && (
                        <p className={styles.insProvider}>
                          {" "}
                          via {ins.provider}
                        </p>
                      )}

                      {ins.flags && ins.flags.length > 0 && (
                        <div className={styles.flagsContainer}>
                          {ins.flags.map((flag, idx) => (
                            <span key={idx} className={styles.flagBadge}>
                              {flag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  ))
                ) : (
                  <div className={styles.noResultsContainer}>
                    <p className={styles.noResultsText}>
                      No banks found matching your search
                    </p>
                    <Link to="#" className={styles.contactLink}>
                      Contact us to request support for your bank &rarr;
                    </Link>
                  </div>
                )}
              </div>
            )}
          </div>
        </Container>
      </div>
      <Footer></Footer>
    </>
  );
}

export default CoveragePage;
