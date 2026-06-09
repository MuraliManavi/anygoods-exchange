import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import {
  ref,
  onValue,
  update
} from "firebase/database";

import { db } from "../firebase";

function EditProduct() {
  const { id } = useParams();

  const navigate =
    useNavigate();

  const [form, setForm] =
    useState({
      name: "",
      price: "",
      location: "",
      category: "",
      description: "",
      phone: "",
      image: ""
    });

  useEffect(() => {
    onValue(
      ref(db, `products/${id}`),
      (snapshot) => {
        const data =
          snapshot.val();

        if (data) {
          setForm(data);
        }
      }
    );
  }, [id]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]:
        e.target.value
    });
  };

  const updateProduct =
    async (e) => {
      e.preventDefault();

      await update(
        ref(db, `products/${id}`),
        form
      );

      alert(
        "Product Updated"
      );

      navigate(
        `/product/${id}`
      );
    };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1>
          ✏ Edit Product
        </h1>

        <form
          onSubmit={
            updateProduct
          }
        >
          <input
            name="name"
            value={form.name}
            onChange={
              handleChange
            }
            placeholder="Name"
            style={styles.input}
          />

          <input
            name="price"
            value={form.price}
            onChange={
              handleChange
            }
            placeholder="Price"
            style={styles.input}
          />

          <input
            name="location"
            value={
              form.location
            }
            onChange={
              handleChange
            }
            placeholder="Location"
            style={styles.input}
          />

          <textarea
            name="description"
            value={
              form.description
            }
            onChange={
              handleChange
            }
            placeholder="Description"
            style={
              styles.textarea
            }
          />

          <button
            type="submit"
            style={styles.btn}
          >
            Save Changes
          </button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#0f1117",
    display: "flex",
    justifyContent: "center",
    padding: "40px"
  },

  card: {
    width: "700px",
    background: "#1e1e1e",
    padding: "30px",
    borderRadius: "20px",
    color: "#fff"
  },

  input: {
    width: "100%",
    padding: "15px",
    marginBottom: "15px",
    borderRadius: "10px"
  },

  textarea: {
    width: "100%",
    minHeight: "120px",
    marginBottom: "15px"
  },

  btn: {
    width: "100%",
    background: "#ff6b00",
    color: "#fff",
    border: "none",
    padding: "15px",
    borderRadius: "10px"
  }
};

export default EditProduct;