import { useState } from "react";
import styles from "./FeedbackCard.module.css";

function FeedbackCard({
  image,
  name,
  review = "",
  rating,
  onParentToggle,
}) {
  const [isExpanded, setIsExpanded] = useState(false);

  const TEXT_LIMIT = 160;
  const isLongText = review.length > TEXT_LIMIT;

  const displayedReview =
    isLongText && !isExpanded
      ? `${review.substring(0, TEXT_LIMIT)}...`
      : review;

  const handleToggle = (e) => {
    e.stopPropagation();
    const nextState = !isExpanded;
    setIsExpanded(nextState);

    if (onParentToggle) {
      onParentToggle(nextState);
    }
  };

  const getInitials = (userName) => {
    if (!userName) return "";
    const parts = userName.split(" ");
    if (parts.length > 1) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return userName.substring(0, 2).toUpperCase();
  };

  return (
    <div className={`${styles.card} ${isExpanded ? styles.expanded : ""}`}>
      <div className={styles.header}>
        {image ? (
          <img src={image} alt={name} className={styles.avatar} />
        ) : (
          <div className={styles.avatarFallback}>
            {getInitials(name)}
          </div>
        )}
        <h4 className={styles.name}>{name}</h4>
      </div>

      {rating && rating > 0 && (
        <div className={styles.rating}>
          {Array.from({ length: 5 }).map((_, index) => (
            <span
              key={index}
              className={`${styles.star} ${index < rating ? styles.filled : ""}`}
            >
              ★
            </span>
          ))}
        </div>
      )}

      <p className={styles.review}>{displayedReview}</p>

      {isLongText && (
        <button onClick={handleToggle} className={styles.readMoreBtn}>
          {isExpanded ? "Read less" : "Read more"}
        </button>
      )}
    </div>
  );
}

export default FeedbackCard;