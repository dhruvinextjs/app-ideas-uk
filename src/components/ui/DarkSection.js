import styles from './DarkSection.module.css';
export default function DarkSection({ children, bgImage }) {
  return (
    <div className={styles.dark} style={bgImage ? { '--hero-bg': `url(${bgImage})` } : undefined}>
      {children}
    </div>
  );
}
