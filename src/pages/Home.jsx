import { useState, useEffect } from "react";
import { ref, onValue } from "firebase/database";
import { db } from "../firebase";
import ProductCard from "../components/ProductCard";

function Home() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  useEffect(() => {
    const productsRef = ref(db, "products");

    onValue(productsRef, (snapshot) => {
      const data = snapshot.val();

      if (!data) {
        setProducts([]);
        return;
      }

      const arr = Object.keys(data).map((key) => ({
        id: key,
        ...data[key]
      }));

      setProducts(arr.reverse());
    });
  }, []);

  const featuredProducts = products.filter(
    (item) => item.featured === true
  );

  const filteredProducts = products.filter((item) => {
    const matchSearch =
      item.name
        ?.toLowerCase()
        .includes(search.toLowerCase());

    const matchCategory =
      category === "All"
        ? true
        : item.category === category;

    return matchSearch && matchCategory;
  });

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>
        ANY GOODS EXCHANGE
      </h1>

      <p style={styles.subtitle}>
        Buy • Sell • Reuse • Exchange
      </p>

      <input
        type="text"
        placeholder="🔍 Search Products..."
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
        style={styles.search}
      />

      <select
        value={category}
        onChange={(e) =>
          setCategory(e.target.value)
        }
        style={styles.filter}
      >
        <option>All</option>
        <option>Electronics</option>
        <option>Mobile</option>
        <option>Laptop</option>
        <option>Furniture</option>
        <option>Vehicle</option>
        <option>Books</option>
      </select>

      {featuredProducts.length > 0 && (
        <>
          <h2 style={styles.sectionTitle}>
            ⭐ Featured Products
          </h2>

          <div style={styles.grid}>
            {featuredProducts.map((item) => (
              <ProductCard
                key={item.id}
                item={item}
              />
            ))}
          </div>
        </>
      )}

      <h2 style={styles.sectionTitle}>
        📦 All Products
      </h2>

      {filteredProducts.length === 0 ? (
        <div style={styles.empty}>
          No Products Found
        </div>
      ) : (
        <div style={styles.grid}>
          {filteredProducts.map((item) => (
            <ProductCard
              key={item.id}
              item={item}
            />
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    padding: "20px",
    maxWidth: "1400px",
    margin: "0 auto"
  },

  title: {
    textAlign: "center",
    color: "#3B2416",
    marginBottom: "5px"
  },

  subtitle: {
    textAlign: "center",
    color: "#6B4A32",
    marginBottom: "25px"
  },

  search: {
    width: "100%",
    padding: "14px",
    borderRadius: "10px",
    border: "1px solid #ddd",
    marginBottom: "10px"
  },

  filter: {
    width: "100%",
    padding: "14px",
    borderRadius: "10px",
    border: "1px solid #ddd",
    marginBottom: "25px"
  },

  sectionTitle: {
    color: "#3B2416",
    marginBottom: "15px",
    marginTop: "25px"
  },

  grid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit,minmax(280px,1fr))",
    gap: "20px"
  },

  empty: {
    textAlign: "center",
    padding: "40px",
    fontSize: "22px",
    color: "#666"
  }
};

export default Home;