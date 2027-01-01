import styles from './BottomBlur.module.css';

export function BottomBlur() {
  return (
    <div className={styles.blur} aria-hidden="true">
      <span />
      <span />
      <span />
      <span />
    </div>
  );
}
