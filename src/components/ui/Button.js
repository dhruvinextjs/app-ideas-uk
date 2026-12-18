import Link from 'next/link';
import { Icon } from '@/lib/icons';
import styles from './Button.module.css';

/** variant: 'accent' (yellow) | size: 'sm' | 'md' */
export default function Button({ href, children, variant = 'accent', size = 'md', arrow = true, className = '' }) {
  return (
    <Link href={href} className={`${styles.btn} ${styles[variant]} ${styles[size]} ${className}`}>
      <span>{children}</span>
      {arrow && <Icon name="ArrowRight" className={styles.arrow} size={18} strokeWidth={2.2} />}
    </Link>
  );
}
