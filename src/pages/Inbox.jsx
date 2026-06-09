import { useEffect, useState } from "react";
import { ref, onValue } from "firebase/database";
import { db, auth } from "../firebase";
import { Link } from "react-router-dom";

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

      const arr = Object.keys(data)
        .map((key) => ({
          id: key,
          ...data[key]
        }))
        .filter(
          (chat) =>
            chat.buyerId === user.uid ||
            chat.sellerId === user.uid
        );

      setChats(arr.reverse());
    });
  }, []);

  if (chats.length === 0) {
    return (
      <div style={styles.container}>
        <h1 style={styles.title}>
          💬 Inbox
        </h1>

        <div style={styles.emptyCard}>
          <div style={styles.icon}>
            💬
          </div>

          <h2 style={styles.emptyTitle}>
            No Conversations Yet
          </h2>

          <p style={styles.emptyText}>
            Start chatting with sellers
            and your conversations will
            appear here.
          </p>

          <Link to="/">
            <button style={styles.shopBtn}>
              Browse Products
            </button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>
        💬 Inbox
      </h1>

      <div style={styles.chatList}>
        {chats.map((chat) => (
          <Link
            key={chat.id}
            to={`/chat/${chat.id}`}
            style={styles.chatLink}
          >
            <div style={styles.chatCard}>
              <h3>
                {chat.productName ||
                  "Product Chat"}
              </h3>

              <p>
                {chat.lastMessage ||
                  "No messages yet"}
              </p>

              <small>
                Open Conversation →
              </small>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "#0B0B0B",
    padding: "40px"
  },

  title: {
    color: "#ffffff",
    fontSize: "42px",
    marginBottom: "30px"
  },

  emptyCard: {
    background: "#1F2937",
    color: "#ffffff",
    padding: "80px 40px",
    borderRadius: "24px",
    textAlign: "center",
    maxWidth: "1200px",
    margin: "0 auto",
    boxShadow:
      "0 15px 40px rgba(0,0,0,.35)"
  },

  icon: {
    fontSize: "60px",
    marginBottom: "20px"
  },

  emptyTitle: {
    fontSize: "32px",
    marginBottom: "15px"
  },

  emptyText: {
    color: "#D1D5DB",
    fontSize: "18px",
    marginBottom: "30px"
  },

  shopBtn: {
    background: "#FF6B00",
    color: "#ffffff",
    border: "none",
    padding: "15px 28px",
    borderRadius: "12px",
    cursor: "pointer",
    fontSize: "16px",
    fontWeight: "bold"
  },

  chatList: {
    display: "grid",
    gap: "20px"
  },

  chatLink: {
    textDecoration: "none"
  },

  chatCard: {
    background: "#1F2937",
    color: "#ffffff",
    padding: "25px",
    borderRadius: "18px",
    boxShadow:
      "0 8px 20px rgba(0,0,0,.25)"
  }
};

export default Inbox;