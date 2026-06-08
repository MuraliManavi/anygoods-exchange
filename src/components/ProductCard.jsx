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
          "https://via.placeholder.com/300x200"
        }
        alt={item.name}
        style={styles.image}
      />

      <h3>{item.name}</h3>

      <p style={styles.price}>
        ₹ {item.price}
      </p>

      <p>
        📍 {item.location}
      </p>

      <p>
        📂 {item.category}
      </p>

      <Link
        to={`/product/${item.id}`}
      >
        <button style={styles.btn}>
          View Details
        </button>
      </Link>
    </div>
  );
}

const styles = {
  card: {
    background: "#FFF8EE",
    borderRadius: "15px",
    padding: "15px",
    boxShadow:
      "0 4px 12px rgba(0,0,0,.08)",
    position: "relative"
  },

  featured: {
    position: "absolute",
    top: "10px",
    right: "10px",
    background: "#FFD700",
    padding: "5px 10px",
    borderRadius: "8px",
    fontWeight: "bold"
  },

  image: {
    width: "100%",
    height: "220px",
    objectFit: "cover",
    borderRadius: "10px"
  },

  price: {
    color: "#3B2416",
    fontWeight: "bold",
    fontSize: "20px"
  },

  btn: {
    width: "100%",
    marginTop: "10px",
    padding: "10px",
    border: "none",
    borderRadius: "10px",
    background: "#3B2416",
    color: "white",
    cursor: "pointer"
  }
};

export default ProductCard;