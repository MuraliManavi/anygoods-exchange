import { useEffect, useState } from "react";
import { auth, db } from "../firebase";
import { ref, onValue } from "firebase/database";
import ProductCard from "../components/ProductCard";

function Wishlist() {
  const [products, setProducts] = useState([]);
  const [wishlistIds, setWishlistIds] =
    useState([]);

  useEffect(() => {
    const user = auth.currentUser;

    if (!user) return;

    onValue(
      ref(db, "wishlist/" + user.uid),
      (snapshot) => {
        const data = snapshot.val();

        if (data) {
          setWishlistIds(
            Object.keys(data)
          );
        } else {
          setWishlistIds([]);
        }
      }
    );

    onValue(
      ref(db, "products"),
      (snapshot) => {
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

        setProducts(arr);
      }
    );
  }, []);

  const wishlistProducts =
    products.filter((item) =>
      wishlistIds.includes(item.id)
    );

  return (
    <div style={styles.container}>
      <h1>Wishlist ❤️</h1>

      <h3>
        Saved Products:
        {" "}
        {wishlistProducts.length}
      </h3>

      <div style={styles.grid}>
        {wishlistProducts.map(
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
  container: {
    padding: "20px"
  },

  grid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit,minmax(250px,1fr))",
    gap: "20px"
  }
};

export default Wishlist;