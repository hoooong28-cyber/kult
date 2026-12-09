import Header from '@/components/Header';
import styles from './[slug]/picks.module.css';

export default function LoadingPicks() {
  return (
    <div className={styles.paper} lang="ko">
      <Header section="results" />
      <div className={styles.wrap}>
        <div className={styles.resultIntro}>
          <p className={styles.dek} role="status">추천 장소를 불러오는 중이에요.</p>
        </div>
      </div>
    </div>
  );
}
