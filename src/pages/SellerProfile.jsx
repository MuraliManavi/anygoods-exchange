import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { ref, onValue } from "firebase/database";
import { db } from "../firebase";
import ProductCard from "../components/ProductCard";

function SellerProfile() {
  const { sellerId } = useParams();

  const [products, setProducts] =
    useState([]);

  const [seller, setSeller] =
    useState("");

  useEffect(() => {
    onValue(
      ref(db, "products"),
      (snapshot) => {
        const data =
          snapshot.val();

        if (!data) {
          setProducts([]);
          return;
        }

        const arr =
          Object.keys(data)
            .map((key) => ({
              id: key,
              ...data[key]
            }))
            .filter(
              (item) =>
                item.uid ===
                sellerId
            );

        setProducts(arr);

        if (
          arr.length > 0
        ) {
          setSeller(
            arr[0].owner
          );
        }
      }
    );
  }, [sellerId]);

  return (
    <div style={styles.page}>
      <div style={styles.profile}>
        <h1>
          👤 Seller Profile
        </h1>

        <h3>{seller}</h3>

        <p>
          📦 Total
          Products:
          {
            products.length
          }
        </p>
      </div>

      <h2>
        Seller Products
      </h2>

      <div style={styles.grid}>
        {products.map(
          (item) => (
            <ProductCard
              key={item.id}
              item={item}
            />
          )
        )}
      </div>
    </div>
  );
}

const styles = {
  page: {
    background:
      "#0f1117",
    minHeight:
      "100vh",
    padding: "40px",
    color: "#fff"
  },

  profile: {
    background:
      "#1e1e1e",
    padding: "30px",
    borderRadius:
      "20px",
    marginBottom:
      "30px"
  },

  grid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit,minmax(300px,1fr))",
    gap: "25px"
  }
};

export default SellerProfile;