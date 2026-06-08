import { useEffect, useState } from "react";
import {
  ref,
  onValue,
  remove,
  update
} from "firebase/database";

import { auth, db } from "../firebase";

function Admin() {
     const ADMIN_EMAIL =
    "muralivaraprasad8@gmail.com";

  if (
    auth.currentUser?.email !==
    ADMIN_EMAIL
  ) {
    return (
      <div
        style={{
          padding: "50px",
          textAlign: "center"
        }}
      >
        <h2>
          🚫 Access Denied
        </h2>

        <p>
          Admin only page
        </p>
      </div>
    );
  }

  const [products, setProducts] =
    useState([]);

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
          Object.keys(data).map(
            (key) => ({
              id: key,
              ...data[key]
            })
          );

        setProducts(arr);
      }
    );
  }, []);

  const deleteProduct =
    async (id) => {
      const ok =
        window.confirm(
          "Delete Product?"
        );

      if (!ok) return;

      await remove(
        ref(
          db,
          `products/${id}`
        )
      );
    };

  const toggleFeatured =
    async (
      id,
      current
    ) => {
      await update(
        ref(
          db,
          `products/${id}`
        ),
        {
          featured:
            !current
        }
      );
    };

  const totalProducts =
    products.length;

  const featuredProducts =
    products.filter(
      (p) => p.featured
    ).length;

  const totalViews =
    products.reduce(
      (sum, p) =>
        sum +
        Number(
          p.views || 0
        ),
      0
    );

  return (
    <div style={styles.container}>
      <h1>
        🛡 AGE Admin
        Dashboard
      </h1>

      <div style={styles.stats}>
        <div
          style={styles.stat}
        >
          📦 Products
          <br />
          {
            totalProducts
          }
        </div>

        <div
          style={styles.stat}
        >
          ⭐ Featured
          <br />
          {
            featuredProducts
          }
        </div>

        <div
          style={styles.stat}
        >
          👀 Views
          <br />
          {totalViews}
        </div>
      </div>

      <h2>
        All Products
      </h2>

      {products.map(
        (item) => (
          <div
            key={item.id}
            style={
              styles.card
            }
          >
            <img
              src={
                item.image
              }
              alt=""
              style={
                styles.image
              }
            />

            <div
              style={
                styles.info
              }
            >
              <h3>
                {
                  item.name
                }
              </h3>

              <p>
                ₹
                {
                  item.price
                }
              </p>

              <p>
                Owner:
                {" "}
                {
                  item.owner
                }
              </p>

              <p>
                Views:
                {" "}
                {
                  item.views ||
                  0
                }
              </p>

              <div
                style={
                  styles.actions
                }
              >
                <button
                  style={
                    styles.featureBtn
                  }
                  onClick={() =>
                    toggleFeatured(
                      item.id,
                      item.featured
                    )
                  }
                >
                  {item.featured
                    ? "⭐ Remove"
                    : "⭐ Feature"}
                </button>

                <button
                  style={
                    styles.deleteBtn
                  }
                  onClick={() =>
                    deleteProduct(
                      item.id
                    )
                  }
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        )
      )}
    </div>
  );
}

const styles = {
  container: {
    padding: "20px"
  },

  stats: {
    display: "flex",
    gap: "20px",
    marginBottom:
      "30px"
  },

  stat: {
    background:
      "#FFF8EE",
    padding: "20px",
    borderRadius:
      "12px",
    minWidth: "150px",
    textAlign:
      "center",
    fontWeight:
      "bold"
  },

  card: {
    display: "flex",
    gap: "20px",
    background:
      "#FFF8EE",
    padding: "15px",
    borderRadius:
      "12px",
    marginBottom:
      "15px"
  },

  image: {
    width: "120px",
    height: "120px",
    objectFit:
      "cover",
    borderRadius:
      "10px"
  },

  info: {
    flex: 1
  },

  actions: {
    display: "flex",
    gap: "10px"
  },

  featureBtn: {
    background:
      "#FFD700",
    border: "none",
    padding:
      "10px 15px",
    borderRadius:
      "8px"
  },

  deleteBtn: {
    background:
      "#E53935",
    color: "white",
    border: "none",
    padding:
      "10px 15px",
    borderRadius:
      "8px"
  }
};

export default Admin;