import { Link, useNavigate } from 'react-router-dom';
import { CartContext } from './CartContext';
import { useContext } from 'react';
import styles from '../styles/Nav.module.css';

export default function Nav() {
  const { cartItems } = useContext(CartContext);
  const navigate = useNavigate();

  const goToHome = () => {
    navigate('/');
  };

  return (
    <nav className={styles.nav}>
      <h1
        className={styles.header}
        onClick={goToHome}
        role="button"
        tabIndex={0}
        aria-label="Go to Home"
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') goToHome();
        }}
      >
        Tech Vault
      </h1>
      <div className={styles.linkContainer}>
        <Link to="/" className={styles.link}>
          Home
        </Link>
        <Link to="/shop" className={styles.link}>
          Shop
        </Link>
        <Link to="/cart" className={styles.link}>
          Cart ({cartItems.length})
        </Link>
      </div>
    </nav>
  );
}
