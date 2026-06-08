import { useEffect, useState } from "react";
import { auth, db } from "../firebase";
import { ref, onValue } from "firebase/database";
import { Link } from "react-router-dom";

function MyProducts() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const user = auth.currentUser;

    if (!user) return;

    onValue(ref(db, "products"), (snapshot) => {
      const data = snapshot.val();

      if (!data) {
        setProducts([]);
        return;
      }
      const totalProducts =
 products.length;

const totalValue =
 products.reduce(
  (sum,item)=>
   sum +
   Number(item.price || 0),
  0
 );

const totalViews =
 products.reduce(
  (sum,item)=>
   sum +
   Number(item.views || 0),
  0
 );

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

  return (
    <div style={styles.container}>
      <h1>My Products</h1>

      <h3>
        Total Products: {products.length}
      </h3>

      <div style={styles.grid}>
        {products.map((item) => (
          <div
            key={item.id}
            style={styles.card}
          >
            <img
              src={item.image}
              alt={item.name}
              style={styles.image}
            />

            <h3>{item.name}</h3>

            <p>₹ {item.price}</p>

            <Link
              to={`/edit/${item.id}`}
            >
              <button style={styles.btn}>
                Edit
              </button>
            </Link>

            <Link
              to={`/product/${item.id}`}
            >
              <button style={styles.viewBtn}>
                View
              </button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "20px"
  },

  grid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit,minmax(250px,1fr))",
    gap: "20px"
  },

  card: {
    background: "#FFF8EE",
    padding: "15px",
    borderRadius: "15px"
  },

  image: {
    width: "100%",
    height: "220px",
    objectFit: "cover",
    borderRadius: "10px"
  },

  btn: {
    background: "#2196F3",
    color: "white",
    border: "none",
    padding: "10px",
    borderRadius: "8px",
    marginRight: "10px"
  },

  viewBtn: {
    background: "#3B2416",
    color: "white",
    border: "none",
    padding: "10px",
    borderRadius: "8px"
  }
};

export default MyProducts;