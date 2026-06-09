import { useEffect, useState } from "react";
import { auth, db } from "../firebase";
import { ref, onValue } from "firebase/database";
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";

function MyProducts() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const user = auth.currentUser;

    if (!user) return;

    const productsRef = ref(db, "products");

    onValue(productsRef, (snapshot) => {
      const data = snapshot.val();

      if (!data) {
        setProducts([]);
        return;
      }

      const arr = Object.keys(data)
        .map((key) => ({
          id: key,
          ...data[key]
        }))
        .filter(
          (item) => item.uid === user.uid
        );

      setProducts(arr);
    });
  }, []);

  if (products.length === 0) {
    return (
      <div style={styles.container}>
        <h1 style={styles.title}>
          📦 My Products
        </h1>

        <div style={styles.emptyCard}>
          <h2>No Products Yet</h2>

          <p>
            Start selling your first item
          </p>

          <Link to="/add">
            <button style={styles.addBtn}>
              + Add Product
            </button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1>📦 My Products</h1>

        <Link to="/add">
          <button style={styles.addBtn}>
            + Add Product
          </button>
        </Link>
      </div>

      <div style={styles.stats}>
        Total Products: {products.length}
      </div>

      <div style={styles.grid}>
        {products.map((item) => (
          <ProductCard
            key={item.id}
            item={item}
          />
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "40px",
    maxWidth: "1400px",
    margin: "0 auto"
  },

  title: {
    marginBottom: "20px"
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "25px"
  },

  stats: {
    background: "#fff",
    padding: "15px",
    borderRadius: "15px",
    marginBottom: "25px",
    boxShadow:
      "0 5px 15px rgba(0,0,0,.08)",
    fontWeight: "bold"
  },

  grid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit,minmax(300px,1fr))",
    gap: "25px"
  },

  emptyCard: {
    background: "#fff",
    padding: "50px",
    borderRadius: "20px",
    textAlign: "center",
    boxShadow:
      "0 10px 25px rgba(0,0,0,.08)"
  },

  addBtn: {
    background: "#ff6b00",
    color: "#fff",
    border: "none",
    padding: "14px 24px",
    borderRadius: "12px",
    cursor: "pointer",
    fontWeight: "bold"
  }
};

export default MyProducts;