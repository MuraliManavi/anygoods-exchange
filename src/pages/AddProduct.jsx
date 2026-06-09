import { useState } from "react";
import { auth, db } from "../firebase";
import { push, ref, set } from "firebase/database";
import { useNavigate } from "react-router-dom";

function AddProduct() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    price: "",
    location: "",
    description: "",
    category: "Mobile",
    phone: "",
    image: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]:
        e.target.value
    });
  };

  const addProduct = async (e) => {
    e.preventDefault();

    const user =
      auth.currentUser;

    if (!user) {
      alert("Login First");
      return;
    }

    const newRef = push(
      ref(db, "products")
    );

    await set(newRef, {
      ...form,
      uid: user.uid,
      owner: user.email,
      featured: false,
      views: 0,
      createdAt: Date.now()
    });

    alert(
      "Product Added Successfully"
    );

    navigate("/");
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>
          Sell Your Product
        </h1>

        <p style={styles.subtitle}>
          Reach thousands of buyers
        </p>

        <form
          onSubmit={addProduct}
        >
          <input
            type="text"
            name="name"
            placeholder="Product Name"
            value={form.name}
            onChange={
              handleChange
            }
            style={styles.input}
            required
          />

          <input
            type="number"
            name="price"
            placeholder="Price ₹"
            value={form.price}
            onChange={
              handleChange
            }
            style={styles.input}
            required
          />

          <input
            type="text"
            name="location"
            placeholder="Location"
            value={
              form.location
            }
            onChange={
              handleChange
            }
            style={styles.input}
            required
          />

          <textarea
            name="description"
            placeholder="Product Description"
            value={
              form.description
            }
            onChange={
              handleChange
            }
            style={
              styles.textarea
            }
            required
          />

          <select
            name="category"
            value={
              form.category
            }
            onChange={
              handleChange
            }
            style={styles.input}
          >
            <option>
              Mobile
            </option>
            <option>
              Laptop
            </option>
            <option>
              Electronics
            </option>
            <option>
              Vehicle
            </option>
            <option>
              Furniture
            </option>
            <option>
              Books
            </option>
          </select>

          <input
            type="text"
            name="phone"
            placeholder="WhatsApp Number"
            value={
              form.phone
            }
            onChange={
              handleChange
            }
            style={styles.input}
          />

          <input
            type="text"
            name="image"
            placeholder="Image URL"
            value={
              form.image
            }
            onChange={
              handleChange
            }
            style={styles.input}
            required
          />

          {form.image && (
            <img
              src={
                form.image
              }
              alt=""
              style={
                styles.preview
              }
            />
          )}

          <button
            type="submit"
            style={styles.btn}
          >
            🚀 Publish Product
          </button>
        </form>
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
    display: "flex",
    justifyContent:
      "center",
    alignItems:
      "center",
    padding: "40px"
  },

  card: {
    width: "100%",
    maxWidth: "700px",
    background:
      "#1e1e1e",
    padding: "40px",
    borderRadius:
      "25px",
    color: "#fff"
  },

  title: {
    textAlign:
      "center",
    marginBottom:
      "10px"
  },

  subtitle: {
    textAlign:
      "center",
    color: "#aaa",
    marginBottom:
      "30px"
  },

  input: {
    width: "100%",
    padding: "15px",
    marginBottom:
      "15px",
    borderRadius:
      "12px",
    border:
      "1px solid #333",
    background:
      "#111",
    color: "#fff",
    fontSize: "16px"
  },

  textarea: {
    width: "100%",
    minHeight:
      "130px",
    padding: "15px",
    marginBottom:
      "15px",
    borderRadius:
      "12px",
    border:
      "1px solid #333",
    background:
      "#111",
    color: "#fff",
    resize: "none"
  },

  preview: {
    width: "100%",
    height: "250px",
    objectFit:
      "cover",
    borderRadius:
      "15px",
    marginBottom:
      "20px"
  },

  btn: {
    width: "100%",
    padding: "16px",
    border: "none",
    borderRadius:
      "12px",
    background:
      "#ff6b00",
    color: "#fff",
    fontSize: "18px",
    fontWeight:
      "bold",
    cursor: "pointer"
  }
};

export default AddProduct;