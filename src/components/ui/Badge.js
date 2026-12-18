import { Icon } from '@/lib/icons';
import styles from './Badge.module.css';
export default function Badge({ children }) {
  return (
    <span className={styles.badge}>
      <Icon name="Sparkles" size={13} />
      {children}
    </span>
  );
}
