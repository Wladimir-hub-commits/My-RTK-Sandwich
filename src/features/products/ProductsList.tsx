import { useDispatch, useSelector } from "react-redux";
import { fetchProducts, selectLoading, selectProducts } from "./productsSlice";
import type { AppDispatch } from "../../app/store";
import { useEffect } from "react";
import styles from "./ProductsList.module.css";

interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

export const ProductsList = () => {
  const dispatch = useDispatch<AppDispatch>();
  const products = useSelector(selectProducts);
  const loading = useSelector(selectLoading);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  if (loading) return <p className={styles.loading}>Загрузка...</p>;
  if (!products || products.length === 0)
    return <p className={styles.loading}>Нет товаров</p>;

  return (
    <div className={styles.grid}>
      {products.map((product: Product) => (
        <div key={product.id} className={styles.card}>
          <h2 className={styles.name}>
            Рейтинг: {product.rating.rate} ({product.rating.count} отзывов)
          </h2>

          <p className={styles.field}>
            <span>Title:</span> {product.title}
          </p>

          <p className={styles.field}>
            <span>Price:</span> {product.price}
          </p>

          <p className={styles.field}>
            <span>Description:</span> {product.description}
          </p>

          <p className={styles.field}>
            <span>Category:</span> {product.category}
          </p>

          <p className={styles.field}>
            <span>Image:</span>{" "}
            <img src={product.image} alt={product.title} width={100} />
          </p>
        </div>
      ))}
    </div>
  );
};
