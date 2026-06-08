import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { ref, onValue, remove, set } from "firebase/database";
import { auth, db } from "../firebase";

function ProductDetails() {
  const { id } = useParams();
  
  const startChat = async () => {
  const user = auth.currentUser;

  if (!user) {
    alert("Login First");
    return;
  }

  if (user.uid === item.uid) {
    alert("You cannot chat with yourself");
    return;
  }

  const chatRef = push(
    ref(db, "chats")
  );

  await set(chatRef, {
    productId: item.id,
    productName: item.name,
    buyerId: user.uid,
    sellerId: item.uid,
    buyerEmail: user.email,
    sellerEmail: item.owner,
    createdAt: Date.now(),
    lastMessage: ""
  });

  navigate(
    `/chat/${chatRef.key}`
  );
};
  <button
  onClick={startChat}
  style={styles.chatBtn}
>
  💬 Chat Seller
</button>

  const [product, setProduct] = useState(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const productRef = ref(db, "products/" + id);

    onValue(productRef, (snapshot) => {
      const data = snapshot.val();

      if (data) {
        setProduct({
          id,
          ...data
        });
      }
    });
  }, [id]);

  useEffect(() => {
    const user = auth.currentUser;

    if (!user) return;

    const wishRef = ref(
      db,
      "wishlist/" + user.uid + "/" + id
    );

    onValue(wishRef, (snapshot) => {
      setSaved(snapshot.exists());
    });
  }, [id]);

  const deleteProduct = async () => {
    const confirmDelete =
      window.confirm(
        "Delete this product?"
      );

    if (!confirmDelete) return;

    await remove(
      ref(db, "products/" + id)
    );

    alert("Deleted Successfully");

    navigate("/");
  };

  const toggleWishlist = async () => {
    const user = auth.currentUser;

    if (!user) {
      alert("Login First");
      return;
    }

    const wishRef = ref(
      db,
      "wishlist/" + user.uid + "/" + id
    );

    if (saved) {
      await remove(wishRef);
    } else {
      await set(wishRef, true);
    }
  };

  if (!product) {
    return (
      <div style={styles.loading}>
        Loading...
      </div>
    );
  }

  const isOwner =
    auth.currentUser &&
    auth.currentUser.uid ===
      product.uid;

  return (
    <div style={styles.container}>
      <div style={styles.card}>

        <img
          src={product.image}
          alt={product.name}
          style={styles.image}
        />

        <h1>{product.name}</h1>

        <h2>
          ₹ {product.price}
        </h2>

        <p>
          📍 {product.location}
        </p>

        <p>
          📂 {product.category}
        </p>

        <p>
          {product.description}
        </p>

        <p>
          Seller:
          {" "}
          {product.owner}
        </p>

        <div style={styles.actions}>

          {product.phone && (
            <a
              href={`https://wa.me/${product.phone}`}
              target="_blank"
              rel="noreferrer"
            >
              <button style={styles.btn}>
                WhatsApp Seller
              </button>
            </a>
          )}

          <button
            style={styles.wishBtn}
            onClick={toggleWishlist}
          >
            {saved
              ? "❤️ Saved"
              : "🤍 Save"}
          </button>

          {isOwner && (
            <>
              <button
                style={styles.editBtn}
                onClick={() =>
                  navigate(
                    `/edit/${id}`
                  )
                }
              >
                Edit Product
              </button>

              <button
                style={styles.deleteBtn}
                onClick={
                  deleteProduct
                }
              >
                Delete Product
              </button>
            </>
          )}

        </div>

      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    padding: "30px"
  },

  card: {
    width: "900px",
    background: "#FFF8EE",
    padding: "25px",
    borderRadius: "16px",
    boxShadow:
      "0 5px 20px rgba(0,0,0,.1)"
  },

  image: {
    width: "100%",
    maxHeight: "450px",
    objectFit: "cover",
    borderRadius: "12px"
  },

  actions: {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px",
    marginTop: "20px"
  },

  btn: {
    background: "#25D366",
    color: "white",
    border: "none",
    padding: "12px 18px",
    borderRadius: "10px"
  },

  wishBtn: {
    background: "#3B2416",
    color: "white",
    border: "none",
    padding: "12px 18px",
    borderRadius: "10px"
  },

  editBtn: {
    background: "#2196F3",
    color: "white",
    border: "none",
    padding: "12px 18px",
    borderRadius: "10px"
  },
  chatBtn: {
  background: "#4CAF50",
  color: "white",
  border: "none",
  padding: "12px",
  borderRadius: "10px",
  cursor: "pointer",
  width: "100%",
  marginTop: "10px"
},

  deleteBtn: {
    background: "#E53935",
    color: "white",
    border: "none",
    padding: "12px 18px",
    borderRadius: "10px"
  },

  loading: {
    padding: "50px",
    textAlign: "center"
  }
};

export default ProductDetails;