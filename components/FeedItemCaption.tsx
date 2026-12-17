// ~/instagram-next/components/FeedItemCaption.tsx
import styles from "./FeedItem.module.scss";
import { timeAgo } from "../utils/timeAgo.js";
import HashtagText from "./HashtagText.tsx";
import type { Post } from '@/types/post.ts';

type FeedItemCaptionProps = Pick<Post, 'content' | 'createdAt'>;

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
