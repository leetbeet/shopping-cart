import { useState } from 'react';
import styles from '../styles/CartCard.module.css';

export default function CartCard({
  img,
  item,
  price,
  quantity,
  onAdd,
  onDelete,
}) {
  const [value, setValue] = useState(quantity);

  const add = () => setValue(value + 1);
  const subtract = () => setValue(Math.max(1, value - 1));

  return (
    <div className={styles.card}>
      <img src={img} alt={item} height={150} className={styles.img}></img>
      <div className={styles.content}>
        <div className={styles.info}>
          <h3 className={styles.item}>{item}</h3>
          <p className={styles.price}>$ {(price * value).toFixed(2)}</p>
        </div>
        <div className={styles.btns}>
          <div className={styles.quantity}>
            <button onClick={add} className={styles.add}>
              +
            </button>
            <input
              step="1"
              type="number"
              id="amount"
              aria-label="Amount"
              value={value}
              className={styles.input}
              onChange={(e) => {
                const val = e.target.value;
                const num = Math.max(1, Number(val || 1));
                setValue(num);
                onAdd(value);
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
            <button onClick={subtract} className={styles.subtract}>
              -
            </button>
          </div>
          <button
            className={styles.delBtn}
            onClick={() => onDelete(item)}
            aria-label="delete button"
          >
            <svg
              className={styles.svg}
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
            >
              <title>delete</title>
              <path d="M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
