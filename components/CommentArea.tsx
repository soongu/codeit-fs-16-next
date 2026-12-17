// ~/instagram-next/components/CommentArea.tsx
import styles from "./FeedItem.module.scss";
import type { ReactNode } from 'react';

interface CommentAreaProps {
  children: ReactNode;
}

const CommentArea = ({ children }: CommentAreaProps) => {
  return <div className={styles.postComments}>{children}</div>;
};

export default CommentArea;
