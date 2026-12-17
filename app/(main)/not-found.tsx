// ~/instagram-next/app/(main)/not-found.tsx
import styles from "@/components/StatusMessage.module.scss";
import profile from "@/components/ProfilePage.module.scss";

export default function NotFound() {
  return (
    <main className={profile.profileMain}>
      <p className={styles.emptyHint}>이런 주소는 없어요.</p>
    </main>
  );
}
