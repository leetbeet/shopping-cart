import { Link } from 'react-router-dom';
import styles from '../styles/Nav.module.css';

export default function Nav() {
  return (
    <nav className={styles.nav}>
      <div className={styles.first}>
        <h1 className={styles.header}>Tech Vault</h1>
        <Link to="/" className={styles.link}>
          Home
        </Link>
        <Link to="/shop" className={styles.link}>
          Shop
        </Link>
      </div>
      <Link to="/cart" className={styles.link}>
        Cart
      </Link>
    </nav>
  );
}
