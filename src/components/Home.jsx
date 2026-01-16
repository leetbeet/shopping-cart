import Nav from './Nav';
import drive from '../imgs/wd-gaming-drive.png';

export default function Home() {
  return (
    <>
      <Nav />
      <div>
        <h2>Welcome to Tech Vault</h2>
        <p>
          Your one-stop shop for reliable monitors and high-performance storage,
          built for speed, security, and everyday computing.
        </p>
      </div>
      <img src={drive} alt="wd gaming drive" />
    </>
  );
}
