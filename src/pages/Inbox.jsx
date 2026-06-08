import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { auth, db } from "../firebase";
import { ref, onValue } from "firebase/database";

function Inbox() {
  const [chats, setChats] = useState([]);

  useEffect(() => {
    const user = auth.currentUser;

    if (!user) return;

    const chatsRef = ref(db, "chats");

    onValue(chatsRef, (snapshot) => {
      const data = snapshot.val();

      if (!data) {
        setChats([]);
        return;
      }

      const list = [];

      Object.keys(data).forEach((key) => {
        const chat = data[key];

        if (
          chat.buyerId === user.uid ||
          chat.sellerId === user.uid
        ) {
          list.push({
            id: key,
            ...chat
          });
        }
      });

      setChats(list.reverse());
    });
  }, []);

  return (
    <div style={styles.container}>
      <h1>💬 Inbox</h1>

      {chats.length === 0 && (
        <p>No Chats Yet</p>
      )}

      {chats.map((chat) => (
        <div
          key={chat.id}
          style={styles.card}
        >
          <h3>
            {chat.productName}
          </h3>

          <p>
            {chat.lastMessage ||
              "No messages"}
          </p>

          <Link
            to={`/chat/${chat.id}`}
          >
            <button
              style={styles.btn}
            >
              Open Chat
            </button>
          </Link>
        </div>
      ))}
    </div>
  );
}

const styles = {
  container: {
    padding: "20px"
  },

  card: {
    background: "#FFF8EE",
    padding: "15px",
    borderRadius: "12px",
    marginBottom: "15px",
    boxShadow:
      "0 2px 10px rgba(0,0,0,.1)"
  },

  btn: {
    background: "#3B2416",
    color: "white",
    border: "none",
    padding: "10px 15px",
    borderRadius: "8px",
    cursor: "pointer"
  }
};

export default Inbox;