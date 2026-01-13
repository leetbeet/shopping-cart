import { Link } from 'react-router-dom';

export default function Nav() {
  return (
    <>
      <h1>Tech Vault</h1>
      <div>
        <Link to="/">Home</Link>
        <Link to="/shop">Shop</Link>
      </div>
      <Link to="/cart">Cart</Link>
    </>
  );
}
