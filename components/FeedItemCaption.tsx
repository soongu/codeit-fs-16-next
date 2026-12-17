// ~/instagram-next/components/FeedItemCaption.tsx
import styles from "./FeedItem.module.scss";
import { timeAgo } from "../utils/timeAgo.js";
import HashtagText from "./HashtagText.jsx";

interface FeedItemCaptionProps {
  content: string;
  createdAt: string;
}

const FeedItemCaption = ({ content, createdAt }: FeedItemCaptionProps) => {
  return (
    <>
      <span className={styles.caption}>
        <HashtagText text={content} />
      </span>
      <div className={styles.time}>{timeAgo(createdAt)}</div>
    </>
  );
};

export default FeedItemCaption;
