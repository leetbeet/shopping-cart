import { useNavigate } from 'react-router-dom';
import Nav from './Nav';
import drive from '../imgs/wd-gaming-drive.png';
import styles from '../styles/Home.module.css';

export default function Home() {
  const navigate = useNavigate();

  const goToShop = () => {
    navigate('/shop');
  };

  return (
    <>
      <Nav />
      <main className={styles.main}>
        <div className={styles.content}>
          <h2 className={styles.header}>Welcome to Tech Vault</h2>
          <p className={styles.desc}>
            Your one-stop shop for reliable monitors and high-performance
            storage, built for speed, security, and everyday computing.
          </p>
          <button className={styles.btn} onClick={goToShop}>
            Shop Now
          </button>
        </div>
        <img src={drive} alt="wd gaming drive" height={500} />
      </main>
    </>
  );
}
