import Nav from './Nav';
import ShopCard from './ShopCard';
import { useState, useEffect, useContext } from 'react';
import { CartContext } from './CartContext';
import styles from '../styles/Shop.module.css';

const useProductArr = () => {
  const [productArr, setProductArr] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then((res) => {
        if (res.status >= 400) {
          throw new Error('Server error');
        }
        return res.json();
      })
      .then((res) =>
        setProductArr(res.filter((p) => p.category === 'electronics'))
      )
      .catch((error) => setError(error))
      .finally(() => setLoading(false));
  }, []);

  return { productArr, error, loading };
};

export default function Shop() {
  const { addToCart } = useContext(CartContext);
  const { productArr, error, loading } = useProductArr();

  if (loading)
    return (
      <>
        <Nav />
        <h2 className={styles.loading}>Loading...</h2>
      </>
    );

  if (error)
    return (
      <>
        <Nav />
        <h2 className={styles.error}>A network error was encountered.</h2>
      </>
    );

  return (
    <>
      <Nav />
      <main className={styles.productList}>
        {productArr.map((product) => (
          <ShopCard
            key={product.id}
            img={product.image}
            item={product.title}
            price={product.price}
            onAdd={(quantity) =>
              addToCart(product.image, product.title, product.price, quantity)
            }
          />
        ))}
      </main>
    </>
  );
}
