import { useEffect, useState } from "react";
import { auth, db } from "../firebase";
import { ref, onValue } from "firebase/database";
import ProductCard from "../components/ProductCard";

function Wishlist() {
  const [products, setProducts] =
    useState([]);

  useEffect(() => {
    const user =
      auth.currentUser;

    if (!user) return;

    const wishRef = ref(
      db,
      `wishlist/${user.uid}`
    );

    onValue(
      wishRef,
      (wishSnapshot) => {
        const wishlist =
          wishSnapshot.val();

        if (!wishlist) {
          setProducts([]);
          return;
        }

        onValue(
          ref(db, "products"),
          (productSnapshot) => {
            const data =
              productSnapshot.val();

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
                    wishlist[
                      item.id
                    ]
                );

            setProducts(arr);
          }
        );
      }
    );
  }, []);

  if (
    products.length === 0
  ) {
    return (
      <div
        style={
          styles.container
        }
      >
        <h1>
          ❤️ Wishlist
        </h1>

        <div
          style={
            styles.emptyCard
          }
        >
          <h2>
            No Saved Products
          </h2>

          <p>
            Save products
            and they
            will appear
            here.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      style={
        styles.container
      }
    >
      <div
        style={
          styles.header
        }
      >
        <h1>
          ❤️ Wishlist
        </h1>

        <div
          style={
            styles.count
          }
        >
          {
            products.length
          }{" "}
          Saved
          Products
        </div>
      </div>

      <div
        style={styles.grid}
      >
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
  container: {
    background:
      "#0f1117",
    minHeight:
      "100vh",
    padding: "40px",
    color: "#fff"
  },

  header: {
    display: "flex",
    justifyContent:
      "space-between",
    alignItems:
      "center",
    marginBottom:
      "30px"
  },

  count: {
    background:
      "#ff6b00",
    padding:
      "10px 20px",
    borderRadius:
      "20px",
    fontWeight:
      "bold"
  },

  grid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit,minmax(300px,1fr))",
    gap: "25px"
  },

  emptyCard: {
    marginTop: "40px",
    background:
      "#1e1e1e",
    padding: "50px",
    borderRadius:
      "20px",
    textAlign:
      "center"
  }
};

export default Wishlist;