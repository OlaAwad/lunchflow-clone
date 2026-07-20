import styles from "./FAQ.module.css";
import Container from "../../components/Container/Container";
import { useState } from "react";

const faqData = [
  {
    question: "How safe is my data?",
    answer:
      "Lunch Flow uses read-only bank access - we can only view transactions and balances, never make changes or transfers. All connections use bank-grade encryption through regulated providers, and we never see your credentials. We don't sell data or show ads - your privacy is our priority, and subscriptions are our only source of revenue.",
  },
  {
    question: "Why isn't Lunch Flow free?",
    answer:
      "Running a free service just isn't sustainable, which is why GoCardless ended their free tier, unless they sell your data. Bank integrations are expensive with high monthly minimums, and I need to cover secure infrastructure and ongoing development. I want to keep building and improving Lunch Flow for the long run, and I believe fair pricing is the most honest way to do that. That's why I offer big discounts on annual plans - I'd rather have more people using it at reasonable prices than squeeze every penny out of fewer users. If cost is the only thing holding you back, let me know and we can figure something out.",
  },
  {
    question: "What is a 'connection'",
    answer:
      "Connections refer to the number of institutions, not accounts. As long as you can access multiple accounts with the same set of credentials, it's one connection.",
  },
];

function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);
  const toggleFAQ = (index) => {
    // إذا ضغط المستخدم على السؤال المفتوح بالفعل، نقوم بإغلاقه، وإلا نفتح الجديد
    setOpenIndex(openIndex === index ? null : index);
  };
  return (
    <section className={styles.faqSection}>
      <Container>
        <div className={styles.contentWrapper}>
          <h2 className={styles.title}>Frequently Asked Questions</h2>

          <div className={styles.faqList}>
            {faqData.map((item, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={index}
                  className={`${styles.faqItem} ${isOpen ? styles.active : ""}`}
                >
                  <button
                    className={styles.questionButton}
                    onClick={() => toggleFAQ(index)}
                    aria-expanded={isOpen}
                  >
                    <span>{item.question}</span>
                    <span className={styles.arrow}> {isOpen ? "▲" : "▼"} </span>
                  </button>

                  <div
                    className={`${styles.answerWrapper} ${isOpen ? styles.show : ""}`}
                  >
                    <p className={styles.answerText}> {item.answer}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}

export default FAQ;
