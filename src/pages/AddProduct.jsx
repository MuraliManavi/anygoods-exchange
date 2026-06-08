import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { push, ref } from "firebase/database";
import { db, auth } from "../firebase";

function AddProduct() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Electronics");
  const [phone, setPhone] = useState("");
  const [image, setImage] = useState("");

  const handleImage = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {
      setImage(reader.result);
    };

    reader.readAsDataURL(file);
  };

  const addProduct = async () => {
  try {
    const user = auth.currentUser;

    if (!user) {
      alert("Login First");
      return;
    }

    await push(ref(db, "products"), {
      name,
      price,
      location,
      description,
      category,
      phone,
      image,

      uid: user.uid,
      owner: user.email,

       featured: false,
      views: 0,

      createdAt: Date.now()
    });

    alert("Product Added Successfully ✅");

    navigate("/");
  } catch (error) {
    console.error(error);
    alert(error.message);
  }
};
  

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1>Add Product</h1>

        <input
          style={styles.input}
          placeholder="Product Name"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
        />

        <input
          style={styles.input}
          placeholder="Price"
          value={price}
          onChange={(e) =>
            setPrice(e.target.value)
          }
        />

        <input
          style={styles.input}
          placeholder="Location"
          value={location}
          onChange={(e) =>
            setLocation(e.target.value)
          }
        />

        <textarea
          style={styles.textarea}
          placeholder="Description"
          value={description}
          onChange={(e) =>
            setDescription(e.target.value)
          }
        />

        <select
          style={styles.input}
          value={category}
          onChange={(e) =>
            setCategory(e.target.value)
          }
        >
          <option>Electronics</option>
          <option>Mobile</option>
          <option>Laptop</option>
          <option>Furniture</option>
          <option>Vehicle</option>
          <option>Books</option>
        </select>

        <input
          style={styles.input}
          placeholder="WhatsApp Number"
          value={phone}
          onChange={(e) =>
            setPhone(e.target.value)
          }
        />

        <input
          type="file"
          onChange={handleImage}
        />

        {image && (
          <img
            src={image}
            alt="Preview"
            style={styles.preview}
          />
        )}

        <button
          style={styles.btn}
          onClick={addProduct}
        >
          Add Product
        </button>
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
    width: "600px",
    background: "#FFF8EE",
    padding: "25px",
    borderRadius: "15px"
  },

  input: {
    width: "100%",
    padding: "12px",
    marginTop: "10px",
    borderRadius: "10px",
    border: "1px solid #ddd"
  },

  textarea: {
    width: "100%",
    minHeight: "120px",
    marginTop: "10px",
    padding: "12px",
    borderRadius: "10px"
  },

  preview: {
    width: "100%",
    maxHeight: "250px",
    objectFit: "cover",
    marginTop: "15px",
    borderRadius: "10px"
  },

  btn: {
    width: "100%",
    marginTop: "20px",
    padding: "12px",
    border: "none",
    borderRadius: "10px",
    background: "#3B2416",
    color: "white",
    fontSize: "16px"
  }
};

export default AddProduct;