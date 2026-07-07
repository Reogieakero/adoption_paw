import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      © {new Date().getFullYear()} mizo. Licensed veterinary telehealth, wherever you are.
    </footer>
  );
}
