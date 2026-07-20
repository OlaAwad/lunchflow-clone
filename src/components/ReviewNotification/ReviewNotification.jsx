import  { useState, useEffect } from "react";
import styles from "./ReviewNotification.module.css";
import { Reviews } from "../../data/reviews";


function ReviewNotification() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    const initialTimer = setTimeout(() => {
      setIsVisible(true);
    }, 1000);

    return () => clearTimeout(initialTimer);
  }, []);

  useEffect(() => {
    if (isDismissed) return;

    const interval = setInterval(() => {
      setIsVisible(false);

      setTimeout(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % Reviews.length);
        setIsVisible(true);
      }, 300);
      
    }, 30000);
    return () => clearInterval(interval);
  }, [isDismissed]);

  if (isDismissed) return null;

  const currentReview = Reviews[currentIndex];

  return (
    <div
      className={`${styles.reviewContainer} ${isVisible ? styles.visible : ""}`}
    >
      <button
        onClick={() => setIsDismissed(true)}
        className={styles.closeBtn}
        aria-label="Close notification"
      >
        <svg className={styles.closeIcon} viewBox="0 0 24 24">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>

      {currentReview.image && (
        <div className={styles.avatarWrapper}>
          <img
            src={currentReview.image}
            alt={currentReview.name}
            className={styles.avatarImage}
          />
        </div>
      )}

      <div className={styles.contentBody}>
        {currentReview.rating && currentReview.rating > 0 && (
          <div className={styles.rating}>
            {Array.from({ length: 5 }).map((_, index) => (
              <span
                key={index}
                className={`${styles.star} ${index < currentReview.rating ? styles.filled : ""}`}
              >
                ★
              </span>
            ))}
          </div>
        )}
        <p className={styles.reviewText}>{currentReview.review}</p>
        <span className={styles.name}>{currentReview.name}</span>
      </div>
    </div>
  );
}

export default ReviewNotification;
