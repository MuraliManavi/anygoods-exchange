import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  ref,
  onValue,
  remove,
  set,
  update
} from "firebase/database";

import { auth, db } from "../firebase";

function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] =
    useState(null);

  const [saved, setSaved] =
    useState(false);

  useEffect(() => {
    onValue(
      ref(db, "products/" + id),
      (snapshot) => {
        const data =
          snapshot.val();

        if (data) {
           setProduct({
             id,
             ...data
       });

        update(
          ref(db, `products/${id}`),
        {
          views:
           Number(
           data.views || 0
           ) + 1
        }
   );
}
      }
    );
  }, [id]);

  useEffect(() => {
    const user =
      auth.currentUser;

    if (!user) return;

    onValue(
      ref(
        db,
        `wishlist/${user.uid}/${id}`
      ),
      (snapshot) => {
        setSaved(
          snapshot.exists()
        );
      }
    );
  }, [id]);


  const productRef =
  ref(db, "products/" + id);

onValue(productRef, async (snapshot) => {
  const data = snapshot.val();

  if (!data) return;

  setProduct({
    id,
    ...data
  });

  await update(productRef, {
    views:
      (data.views || 0) + 1
  });
});
  const toggleWishlist =
    async () => {
      const user =
        auth.currentUser;

      if (!user) {
        alert(
          "Login First"
        );
        return;
      }

      const wishRef = ref(
        db,
        `wishlist/${user.uid}/${id}`
      );

      if (saved) {
        await remove(
          wishRef
        );
      } else {
        await set(
          wishRef,
          true
        );
      }
    };

  if (!product) {
    return (
      <div
        style={{
          textAlign:
            "center",
          padding:
            "100px"
        }}
      >
        Loading...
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
        style={styles.card}
      >
        <div
          style={
            styles.imageBox
          }
        >
          <img
            src={
              product.image
            }
            alt={
              product.name
            }
            style={
              styles.image
            }
          />
        </div>

        <div
          style={
            styles.details
          }
        >
          <span
            style={
              styles.category
            }
          >
            {
              product.category
            }
          </span>

          <h1>
            {
              product.name
            }
          </h1>

          <h2
            style={
              styles.price
            }
          >
            ₹
            {
              product.price
            }
          </h2>

          <p>
            📍
            {
              product.location
            }
          </p>
          <p>
             👀 {product.views || 0} Views
         </p>

         <Link
            to={`/seller/${product.uid}`}
            style={{
              color: "#ff6b00",
              textDecoration: "none"
          }}
        >
          👤 {product.owner}
          </Link>

          <p
            style={
              styles.desc
            }
          >
            {
              product.description
            }
          </p>

          <div
            style={
              styles.actions
            }
          >
            {product.phone && (
              <a
                href={`https://wa.me/${product.phone}`}
                target="_blank"
                rel="noreferrer"
              >
                <button
                  style={
                    styles.whatsappBtn
                  }
                >
                  WhatsApp
                  Seller
                </button>
              </a>
            )}

            <button
              onClick={
                toggleWishlist
              }
              style={
                styles.wishlistBtn
              }
            >
              {saved
                ? "❤️ Saved"
                : "🤍 Save"}
            </button>
          </div>
        </div>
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
    padding: "50px"
  },

  card: {
    maxWidth:
      "1300px",
    margin:
      "0 auto",
    display: "grid",
    gridTemplateColumns:
      "1fr 1fr",
    gap: "40px",
    background:
      "#1e1e1e",
    borderRadius:
      "25px",
    overflow:
      "hidden"
  },

  imageBox: {
    padding: "25px"
  },

  image: {
    width: "100%",
    height: "600px",
    objectFit:
      "cover",
    borderRadius:
      "20px"
  },

  details: {
    color: "#fff",
    padding: "40px"
  },

  category: {
    background:
      "#ff6b00",
    padding:
      "8px 15px",
    borderRadius:
      "20px"
  },

  price: {
    color: "#ff6b00",
    fontSize:
      "42px"
  },

  desc: {
    marginTop:
      "20px",
    lineHeight:
      "1.8"
  },

  actions: {
    display: "flex",
    gap: "15px",
    marginTop: "30px"
  },

  whatsappBtn: {
    background:
      "#25D366",
    color: "#fff",
    border: "none",
    padding:
      "14px 22px",
    borderRadius:
      "12px",
    cursor: "pointer",
    fontWeight:
      "bold"
  },

  wishlistBtn: {
    background:
      "#ff6b00",
    color: "#fff",
    border: "none",
    padding:
      "14px 22px",
    borderRadius:
      "12px",
    cursor: "pointer",
    fontWeight:
      "bold"
  }
};

export default ProductDetails;