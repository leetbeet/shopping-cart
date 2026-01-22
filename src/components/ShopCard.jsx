import { useState } from 'react';
import styles from '../styles/ShopCard.module.css';

export default function ShopCard({ img, item, price, onAdd }) {
  const [value, setValue] = useState(1);

  const add = () => setValue(value + 1);
  const subtract = () => setValue(Math.max(1, value - 1));

  return (
    <div className={styles.card}>
      <img src={img} alt={item} height={250}></img>
      <div className={styles.content}>
        <div className={styles.info}>
          <h3 className={styles.item}>{item}</h3>
          <p className={styles.price}>$ {price.toFixed(2)}</p>
        </div>
        <form
          aria-label="add-to-cart-form"
          className={styles.form}
          onSubmit={(e) => {
            e.preventDefault();
            onAdd(value);
          }}
        >
          <div className={styles.quantity}>
            <button type="button" onClick={add} className={styles.add}>
              +
            </button>
            <input
              type="number"
              id="amount"
              aria-label="Amount"
              value={value}
              className={styles.input}
              onChange={(e) => {
                const val = e.target.value;
                const num = Math.max(1, Number(val || 1));
                setValue(num);
              }}
              onKeyDown={(e) => {
                // Allow navigation keys, backspace, delete, tab
                if (
                  e.key === 'Backspace' ||
                  e.key === 'Delete' ||
                  e.key === 'ArrowLeft' ||
                  e.key === 'ArrowRight' ||
                  e.key === 'Tab'
                )
                  return;

                // Block anything that is not a digit
                if (!/^\d$/.test(e.key)) {
                  e.preventDefault();
                }
              }}
            />
            <button
              type="button"
              onClick={subtract}
              className={styles.subtract}
            >
              -
            </button>
          </div>
          <button type="submit" className={styles.cartBtn}>
            Add To Cart
          </button>
        </form>
      </div>
    </div>
  );
}
