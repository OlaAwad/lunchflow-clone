import { useState } from "react";
import styles from "./HelpWidget.module.css";
import {
  FaComments,
  FaChevronDown,
  FaHome,
  FaRegCommentDots,
  FaQuestionCircle,
  FaBullhorn,
  FaChevronRight,
  FaPaperPlane,
} from "react-icons/fa";

function HelpWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("home");

  const renderTabContent = () => {
    switch (activeTab) {
      case "home":
        return (
          <div className={styles.heroHeader}>
              <div className={styles.logoIcon}>
                <div className={styles.circleOne}></div>
                <span className={styles.logoLetter}>F</span>
              </div>
            <div className={styles.heroContent}>
              <h3 className={styles.greeting}> Hi, 👋</h3>
              <h2 className={styles.mainTitle}>How can we help you today?</h2>

              <div className={styles.actionCard}>
                <span>Order Help</span>
                <FaChevronRight className={styles.arrowIcon} />
              </div>
            </div>
          </div>
        );

      case "messages":
        return (
          <div className={styles.messagesContent}>
            <div className={styles.tabHeaderBlue}>Messages</div>
            <div className={styles.centerBody}>
              <FaRegCommentDots className={styles.largeIcon} />
              <p className={styles.noDataText}>No messages yet</p>
              <button className={styles.blueActionBtn}>
                <span>Send us a message</span>
                <FaPaperPlane size={12} />
              </button>
            </div>
          </div>
        );

      case "help":
        return (
          <div className={styles.messagesContent}>
            <div className={styles.tabHeaderBlue}>Help</div>
            <div className={styles.centerBody}>
              <FaQuestionCircle className={styles.largeIcon} />
              <p className={styles.noDataText}>Search for help...</p>
            </div>
          </div>
        );

      case "changelog":
        return (
          <div className={styles.messagesContent}>
            <div className={styles.tabHeaderBlue}>Latest Updates</div>
            <div className={styles.centerBody}>
              <FaBullhorn className={styles.largeIcon} />
              <p className={styles.noDataText}>No updates found</p>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className={styles.widgetWrapper}>
      {isOpen && (
        <div className={styles.chatWindow}>
          <div className={styles.mainContentArea}>{renderTabContent()}</div>

          <div className={styles.footerSection}>
            <div className={styles.navTabs}>
              <button
                className={`${styles.navTab} ${activeTab === "home" ? styles.activeTab : ""}`}
                onClick={() => setActiveTab("home")}
              >
                <FaHome />
                <span>Home</span>
              </button>
              <button
                className={`${styles.navTab} ${activeTab === "messages" ? styles.activeTab : ""}`}
                onClick={() => setActiveTab("messages")}
              >
                <FaRegCommentDots />
                <span>Messages</span>
              </button>
              <button
                className={`${styles.navTab} ${activeTab === "help" ? styles.activeTab : ""}`}
                onClick={() => setActiveTab("help")}
              >
                <FaQuestionCircle />
                <span>Help</span>
              </button>
              <button
                className={`${styles.navTab} ${activeTab === "changelog" ? styles.activeTab : ""}`}
                onClick={() => setActiveTab("changelog")}
              >
                <FaBullhorn />
                <span>Changelog</span>
              </button>
            </div>
            <div className={styles.poweredBy}>
              <span>Powered by Featurebase</span>
            </div>
          </div>
        </div>
      )}

      <button
        className={`${styles.helpBtn} ${isOpen ? styles.btnActive : ""}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle Help Widget"
      >
        {isOpen ? <FaChevronDown size={22} /> : <FaComments size={24} />}
      </button>
    </div>
  );
}

export default HelpWidget;
