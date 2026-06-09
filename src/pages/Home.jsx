import { useState, useEffect } from "react";
import { ref, onValue } from "firebase/database";
import { db } from "../firebase";
import ProductCard from "../components/ProductCard";

function Home() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState("All");

  useEffect(() => {
    const productsRef = ref(db, "products");

    onValue(productsRef, (snapshot) => {
      const data = snapshot.val();

      if (!data) {
        setProducts([]);
        return;
      }

      const arr = Object.keys(data).map(
        (key) => ({
          id: key,
          ...data[key]
        })
      );

      setProducts(arr.reverse());
    });
  }, []);

  const categories = [
    "All",
    "Mobile",
    "Laptop",
    "Vehicle",
    "Furniture",
    "Books",
    "Electronics"
  ];

  const filteredProducts = products.filter(
    (item) => {
      const matchSearch =
        item.name
          ?.toLowerCase()
          .includes(search.toLowerCase());

      const matchCategory =
        selectedCategory === "All"
          ? true
          : item.category ===
            selectedCategory;

      return (
        matchSearch && matchCategory
      );
    }
  );

  const featuredProducts =
    products.filter(
      (item) => item.featured === true
    );

  return (
    <div style={styles.page}>
      {/* HERO */}
      <section style={styles.hero}>
        <h1 style={styles.heroTitle}>
          Buy • Sell • Exchange
        </h1>

        <p style={styles.heroText}>
          India's Smart Marketplace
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
      </section>

      {/* CATEGORY */}
      <section style={styles.categories}>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() =>
              setSelectedCategory(cat)
            }
            style={{
              ...styles.cat,
              background:
                selectedCategory === cat
                  ? "#ff6b00"
                  : "#fff",
              color:
                selectedCategory === cat
                  ? "#fff"
                  : "#111"
            }}
          >
            {cat}
          </button>
        ))}
      </section>

      {/* STATS */}
      <section style={styles.stats}>
        <div style={styles.statCard}>
          <h2>{products.length}</h2>
          <p>Total Products</p>
        </div>

        <div style={styles.statCard}>
          <h2>
            {featuredProducts.length}
          </h2>
          <p>Featured Items</p>
        </div>

        <div style={styles.statCard}>
          <h2>
            {products.reduce(
              (sum, item) =>
                sum +
                Number(
                  item.views || 0
                ),
              0
            )}
          </h2>
          <p>Total Views</p>
        </div>
      </section>

      {/* FEATURED */}
      {featuredProducts.length >
        0 && (
        <section style={styles.products}>
          <h2 style={styles.heading}>
            ⭐ Featured Products
          </h2>

          <div style={styles.grid}>
            {featuredProducts.map(
              (item) => (
                <ProductCard
                  key={item.id}
                  item={item}
                />
              )
            )}
          </div>
        </section>
      )}

      {/* ALL PRODUCTS */}
      <section style={styles.products}>
        <h2 style={styles.heading}>
          🛒 Latest Products
        </h2>

        {filteredProducts.length ===
        0 ? (
          <div style={styles.empty}>
            No Products Found
          </div>
        ) : (
          <div style={styles.grid}>
            {filteredProducts.map(
              (item) => (
                <ProductCard
                  key={item.id}
                  item={item}
                />
              )
            )}
          </div>
        )}
      </section>
    </div>
  );
}

const styles = {
  page: {
    background: "#0f1117",
    minHeight: "100vh",
    color: "#fff"
  },

  hero: {
    textAlign: "center",
    padding: "90px 20px",
    background:
      "linear-gradient(135deg,#ff6b00,#ff914d)"
  },

  heroTitle: {
    fontSize: "60px",
    marginBottom: "10px",
    fontWeight: "800"
  },

  heroText: {
    fontSize: "22px",
    marginBottom: "30px"
  },

  search: {
    width: "65%",
    maxWidth: "800px",
    padding: "18px",
    borderRadius: "15px",
    border: "none",
    fontSize: "18px"
  },

  categories: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    flexWrap: "wrap",
    padding: "35px"
  },

  cat: {
    border: "none",
    padding: "15px 25px",
    borderRadius: "15px",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "15px",
    transition: "0.3s"
  },

  stats: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit,minmax(250px,1fr))",
    gap: "25px",
    padding: "0 40px 40px"
  },

  statCard: {
    background: "#1e1e1e",
    padding: "30px",
    borderRadius: "20px",
    textAlign: "center"
  },

  products: {
    padding: "0 40px 50px"
  },

  heading: {
    marginBottom: "25px",
    fontSize: "32px"
  },

  grid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit,minmax(300px,1fr))",
    gap: "25px"
  },

  empty: {
    textAlign: "center",
    padding: "50px",
    background: "#1e1e1e",
    borderRadius: "20px"
  }
};

export default Home;