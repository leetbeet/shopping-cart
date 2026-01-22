import { Link } from 'react-router-dom';
import { CartContext } from './CartContext';
import { useContext } from 'react';
import styles from '../styles/Nav.module.css';

export default function Nav() {
  const { cartItems } = useContext(CartContext);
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
        Cart ({cartItems.length})
      </Link>
    </nav>
  );
}
