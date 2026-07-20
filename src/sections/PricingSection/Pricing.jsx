import styles from "./Pricing.module.css";
import { useState } from "react";

const currencies = {
  GBP: {
    symbol: "£",
    label: "£ GBP",
    baseYearly: 29.99,
    baseMonthly: 2.99,
    extraYearly: 10.0,
    extraMonthly: 1.0,
  },
  USD: {
    symbol: "$",
    label: "$ USD",
    baseYearly: 36.0,
    baseMonthly: 3.6,
    extraYearly: 10.0,
    extraMonthly: 1.0,
  },
  EUR: {
    symbol: "€",
    label: "€ EUR",
    baseYearly: 34.99,
    baseMonthly: 3.49,
    extraYearly: 10.0,
    extraMonthly: 1.0,
  },
};

function Pricing() {
  const [billing, setBilling] = useState("yearly");
  const [currency, setCurrency] = useState("GBP");
  const [connections, setConnections] = useState(2);

  const currInfo = currencies[currency];
  const isYearly = billing === "yearly";

  const includedConnections = isYearly ? 2 : 4;

  const handleBillingChange = (type) => {
    setBilling(type);
    const minRequired = type === "yearly" ? 2 : 4;
    setConnections(minRequired);
  };

  const minConnections = isYearly ? 2 : 4;

  const handleDecrement = () => {
    setConnections((prev) => Math.max(minConnections, prev - 1));
  };

  const handleIncrement = () => {
    setConnections((prev) => prev + 1);
  };

  //Calculating price
  const basePrice = isYearly ? currInfo.baseYearly : currInfo.baseMonthly;
  const extraPricePerUnit = isYearly
    ? currInfo.extraYearly
    : currInfo.extraMonthly;
  const extraConnections = connections - includedConnections;
  const totalRaw = basePrice + extraConnections * extraPricePerUnit;

  const totalFormatted = totalRaw.toFixed(2);
  const monthlyBreakdown = (isYearly ? totalRaw / 12 : totalRaw).toFixed(2);

  return (
    <section className={styles.pricing}>
      <div className={styles.header}>
        <h2>Pricing</h2>
      </div>
      <div className={styles.pricingContainer}>
        {/* Left Side: Controls */}
        <div className={styles.controlsCard}>
          {/* Toggle Billing */}
          <div className={styles.billingToggle}>
            <button
              className={`${styles.toggleBtn} ${!isYearly ? styles.active : ""}`}
              onClick={() => handleBillingChange("monthly")}
            >
              Monthly
            </button>

            <button
              className={`${styles.toggleBtn} ${isYearly ? styles.active : ""}`}
              onClick={() => handleBillingChange("yearly")}
            >
              Yearly
              <span className={styles.badge}> 2 free months</span>
            </button>
          </div>

          {/* connections count */}
          <div className={styles.connectionsControl}>
            <div >
              <span className={styles.counterLabel}>
                How many bank connections?
              </span>
            </div>

            <div className={styles.counterContainer}>
              <button
                type="button"
                className={styles.counterBtn}
                onClick={handleDecrement}
                disabled={connections <= minConnections}
              >
                &minus;
              </button>

              <span className={styles.counterValue}>{connections}</span>

              <button
                type="button"
                className={styles.counterBtn}
                onClick={handleIncrement}
              >
                &#43;
              </button>
            </div>
            <p className={styles.sliderNote}>
              {includedConnections} included, then {currInfo.symbol}
              {extraPricePerUnit.toFixed(2)} each.
            </p>
          </div>

          {/* Currency switcher */}
          <div className={styles.currencySwitcher}>
            {Object.keys(currencies).map((key) => (
              <button
                key={key}
                className={`${styles.currencyBtn} ${currency === key ? styles.activeCurrency : ""}`}
                onClick={() => setCurrency(key)}
              >
                {currencies[key].label}
              </button>
            ))}
          </div>
        </div>
        {/* Right Side: Order Summary Card */}
        <div>
          <div className={styles.summaryCard}>
            <h3>Order summary</h3>

            <div className={styles.summaryRows}>
              <div className={styles.summaryRow}>
                <span>Plan</span>
                <strong>{isYearly ? "Yearly" : "Monthly"}</strong>
              </div>
              <div className={styles.summaryRow}>
                <span>Base ({includedConnections} connections)</span>
                <span>
                  {currInfo.symbol}
                  {basePrice.toFixed(2)}
                </span>
              </div>
              {extraConnections > 0 && (
                <div className={styles.summaryRow}>
                  <span>Extra connections ({extraConnections})</span>
                  <span>
                    {currInfo.symbol}
                    {(extraConnections * extraPricePerUnit).toFixed(2)}
                  </span>
                </div>
              )}
            </div>
            <hr className={styles.divider} />

            <div className={styles.totalSection}>
              <div className={styles.totalHeader}>
                <span>Total</span>
                <span className={styles.mainTotal}>
                  {currInfo.symbol}
                  {totalFormatted}
                </span>
              </div>
              <p className={styles.totalSubtitle}>
                {currInfo.symbol}
                {monthlyBreakdown}/mo billed {isYearly ? "yearly" : "monthly"}
              </p>
            </div>
          </div>
          <button className={styles.signUpBtn}> Sign up</button>
        </div>
      </div>
    </section>
  );
}

export default Pricing;
