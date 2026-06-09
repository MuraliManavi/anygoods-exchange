import { Link } from "react-router-dom";

function ProductCard({ item }) {
  if (!item) return null;

  return (
    <div style={styles.card}>
      {item.featured && (
        <div style={styles.featured}>
          ⭐ Featured
        </div>
      )}

      <img
        src={
          item.image ||
          "https://via.placeholder.com/400"
        }
        alt={item.name}
        style={styles.image}
      />

      <div style={styles.content}>
        <h3 style={styles.name}>
          {item.name}
        </h3>

        <p style={styles.price}>
          ₹ {item.price}
        </p>

        <p style={styles.location}>
          📍 {item.location}
        </p>

        <p style={styles.category}>
          {item.category}
        </p>

        <Link
          to={`/product/${item.id}`}
          style={{
            textDecoration: "none"
          }}
        >
          <button style={styles.btn}>
            View Details →
          </button>
        </Link>
      </div>
    </div>
  );
}

const styles = {
  card: {
    background: "#fff",
    borderRadius: "20px",
    overflow: "hidden",
    boxShadow:
      "0 10px 25px rgba(0,0,0,.08)",
    transition: "0.3s",
    cursor: "pointer",
    position: "relative"
  },

  featured: {
    position: "absolute",
    top: "12px",
    left: "12px",
    background: "#FFD700",
    padding: "6px 12px",
    borderRadius: "20px",
    fontSize: "12px",
    fontWeight: "bold",
    zIndex: 10
  },

  image: {
    width: "100%",
    height: "240px",
    objectFit: "cover"
  },

  content: {
    padding: "18px"
  },

  name: {
    margin: "0 0 10px",
    color: "#222"
  },

  price: {
    fontSize: "24px",
    fontWeight: "bold",
    color: "#ff6b00",
    margin: "10px 0"
  },

  location: {
    color: "#666"
  },

  category: {
    display: "inline-block",
    background: "#f3f4f6",
    padding: "6px 12px",
    borderRadius: "20px",
    marginTop: "10px"
  },

  btn: {
    width: "100%",
    marginTop: "15px",
    border: "none",
    background: "#ff6b00",
    color: "#fff",
    padding: "12px",
    borderRadius: "10px",
    fontWeight: "bold",
    cursor: "pointer"
  }
};

export default ProductCard;