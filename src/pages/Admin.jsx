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

  const [products, setProducts] =
    useState([]);

  useEffect(() => {
    if (
      auth.currentUser?.email !==
      ADMIN_EMAIL
    )
      return;

    const productsRef = ref(
      db,
      "products"
    );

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

      setProducts(arr);
    });
  }, []);

  if (
    auth.currentUser?.email !==
    ADMIN_EMAIL
  ) {
    return (
      <div style={styles.denied}>
        <h1>🚫 Access Denied</h1>
        <p>Admin access only.</p>
      </div>
    );
  }

  const deleteProduct = async (id) => {
    const ok = window.confirm(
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
      <h1 style={styles.title}>
        🛡 AGE Admin Dashboard
      </h1>

      <p style={styles.subtitle}>
        Manage products and
        platform activity
      </p>

      <div style={styles.stats}>
        <div style={styles.stat}>
          <h2>{totalProducts}</h2>
          <p>📦 Products</p>
        </div>

        <div style={styles.stat}>
          <h2>
            {featuredProducts}
          </h2>
          <p>⭐ Featured</p>
        </div>

        <div style={styles.stat}>
          <h2>{totalViews}</h2>
          <p>👀 Views</p>
        </div>
      </div>

      <h2 style={styles.heading}>
        All Products
      </h2>

      {products.length === 0 ? (
        <div style={styles.empty}>
          <h3>
            No Products Found
          </h3>
        </div>
      ) : (
        <div style={styles.grid}>
          {products.map(
            (item) => (
              <div
                key={item.id}
                style={
                  styles.productCard
                }
              >
                <img
                  src={
                    item.image ||
                    "https://via.placeholder.com/400"
                  }
                  alt={
                    item.name
                  }
                  style={
                    styles.image
                  }
                />

                <h3>
                  {item.name}
                </h3>

                <p>
                  ₹ {item.price}
                </p>

                <p>
                  👤{" "}
                  {item.owner}
                </p>

                <p>
                  👀{" "}
                  {item.views ||
                    0}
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
            )
          )}
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    padding: "40px",
    maxWidth: "1400px",
    margin: "0 auto",
    color: "#ffffff"
  },

  title: {
    fontSize: "48px",
    marginBottom: "10px"
  },

  subtitle: {
    color: "#9CA3AF",
    marginBottom: "35px",
    fontSize: "18px"
  },

  denied: {
    padding: "80px",
    textAlign: "center",
    color: "#ffffff"
  },

  stats: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit,minmax(250px,1fr))",
    gap: "25px",
    marginBottom: "40px"
  },

  stat: {
    background: "#1F2937",
    color: "#ffffff",
    padding: "30px",
    borderRadius: "20px",
    textAlign: "center",
    boxShadow:
      "0 10px 25px rgba(0,0,0,.25)"
  },

  heading: {
    marginBottom: "20px",
    fontSize: "32px"
  },

  grid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit,minmax(300px,1fr))",
    gap: "25px"
  },

  productCard: {
    background: "#1F2937",
    color: "#ffffff",
    borderRadius: "20px",
    overflow: "hidden",
    padding: "15px",
    boxShadow:
      "0 10px 25px rgba(0,0,0,.25)"
  },

  image: {
    width: "100%",
    height: "220px",
    objectFit: "cover",
    borderRadius: "15px",
    marginBottom: "15px"
  },

  actions: {
    display: "flex",
    gap: "10px",
    marginTop: "15px"
  },

  featureBtn: {
    flex: 1,
    background: "#FFD700",
    border: "none",
    padding: "12px",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "bold"
  },

  deleteBtn: {
    flex: 1,
    background: "#EF4444",
    color: "#ffffff",
    border: "none",
    padding: "12px",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "bold"
  },

  empty: {
    background: "#1F2937",
    padding: "50px",
    borderRadius: "20px",
    textAlign: "center",
    color: "#ffffff"
  }
};

export default Admin;