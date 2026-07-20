import { useState } from "react";
import styles from "./Feedback.module.css";
import FeedbackCard from "../../components/FeedbackCard/FeedbackCard";
import { Reviews } from "../../data/reviews";


function Feedback() {
  const [isRow1Expanded, setIsRow1Expanded] = useState(false);
  const [isRow2Expanded, setIsRow2Expanded] = useState(false);

  // تقسيم المصفوفة ديناميكياً بناءً على الـ index الفردي والزوجي
  const row1Data = Reviews.filter((_, idx) => idx % 2 === 0);
  const row2Data = Reviews.filter((_, idx) => idx % 2 !== 0);

  return (
    <section className={styles.feedbackSection}>
      <div className={styles.sectionHeader}>
        <h2 className={styles.title}>What Our Users Say</h2>
      </div>

      <div className={styles.marqueeWrapper}>
        {/* Row 1 */}
        <div
          className={`${styles.marqueeRow} ${styles.moveLeft} ${isRow1Expanded ? styles.rowExpanded : ""}`}
        >
          <div className={styles.rowInner}>
            <div className={styles.track}>
              {row1Data.map((card, idx) => (
                <FeedbackCard
                  key={`r1-${idx}`}
                  {...card}
                  onParentToggle={(childState) => setIsRow1Expanded(childState)}
                />
              ))}
              {row1Data.map((card, idx) => (
                <FeedbackCard
                  key={`r1-dup-${idx}`}
                  {...card}
                  onParentToggle={(childState) => setIsRow1Expanded(childState)}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Row 2 */}
        <div
          className={`${styles.marqueeRow} ${styles.moveRight} ${isRow2Expanded ? styles.rowExpanded : ""}`}
        >
          <div className={styles.rowInner}>
            <div className={styles.track}>
              {row2Data.map((card, idx) => (
                <FeedbackCard
                  key={`r2-${idx}`}
                  {...card}
                  onParentToggle={(childState) => setIsRow2Expanded(childState)}
                />
              ))}
              {row2Data.map((card, idx) => (
                <FeedbackCard
                  key={`r2-dup-${idx}`}
                  {...card}
                  onParentToggle={(childState) => setIsRow2Expanded(childState)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Feedback;
