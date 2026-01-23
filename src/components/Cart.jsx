import Nav from './Nav';
import { CartContext } from './CartContext';
import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import CartCard from './CartCard';
import styles from '../styles/Cart.module.css';

export default function Cart() {
  const { cartItems, deleteItem, updateQuantity, clearCart } =
    useContext(CartContext);
  const navigate = useNavigate();

  const goToShop = () => {
    navigate('/shop');
  };

  const total = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  if (cartItems.length === 0) {
    return (
      <>
        <Nav />
        <main className={styles.emptyCart}>
          <h2>Your shopping cart is empty.</h2>
          <button className={styles.shopBtn} onClick={goToShop}>
            Shop Now
          </button>
        </main>
      </>
    );
  }

  return (
    <>
      <Nav />
      <main className={styles.main}>
        {cartItems.map((product) => (
          <CartCard
            key={product.item}
            img={product.img}
            item={product.item}
            price={product.price}
            quantity={product.quantity}
            onAdd={(quantity) => updateQuantity(product.item, quantity)}
            onDelete={(item) => deleteItem(item)}
          />
        ))}
        <div className={styles.checkout}>
          <h2>Total: $ {total.toFixed(2)}</h2>
          <button
            className={styles.checkoutBtn}
            onClick={async () => {
              clearCart();
              setTimeout(() => {
                alert('You have successfully checked out!');
              }, 0);
            }}
          >
            Checkout
          </button>
        </div>
      </main>
    </>
  );
}
