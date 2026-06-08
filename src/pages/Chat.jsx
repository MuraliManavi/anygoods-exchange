import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import {
  ref,
  onValue,
  push,
  set,
  update
} from "firebase/database";

import {
  auth,
  db
} from "../firebase";

function Chat() {
  const { chatId } =
    useParams();

  const [messages, setMessages] =
    useState([]);

  const [text, setText] =
    useState("");

  useEffect(() => {
    const messagesRef = ref(
      db,
      `messages/${chatId}`
    );

    onValue(
      messagesRef,
      (snapshot) => {
        const data =
          snapshot.val();

        if (!data) {
          setMessages([]);
          return;
        }

        const arr =
          Object.keys(data).map(
            (key) => ({
              id: key,
              ...data[key]
            })
          );

        setMessages(arr);
      }
    );
  }, [chatId]);

  const sendMessage =
    async () => {
      if (!text.trim())
        return;

      const user =
        auth.currentUser;

      if (!user) return;

      const msgRef = push(
        ref(
          db,
          `messages/${chatId}`
        )
      );

      await set(msgRef, {
        sender: user.uid,
        text,
        timestamp:
          Date.now()
      });

      await update(
        ref(
          db,
          `chats/${chatId}`
        ),
        {
          lastMessage: text,
          updatedAt:
            Date.now()
        }
      );

      setText("");
    };

  return (
    <div style={styles.container}>
      <h1>💬 Chat</h1>

      <div
        style={
          styles.messages
        }
      >
        {messages.map((msg) => (
          <div
            key={msg.id}
            style={{
              ...styles.message,
              background:
                msg.sender ===
                auth.currentUser
                  ?.uid
                  ? "#D6F5D6"
                  : "#FFF8EE"
            }}
          >
            {msg.text}
          </div>
        ))}
      </div>

      <div
        style={styles.bottom}
      >
        <input
          value={text}
          onChange={(e) =>
            setText(
              e.target.value
            )
          }
          placeholder="Type message..."
          style={styles.input}
        />

        <button
          onClick={
            sendMessage
          }
          style={styles.btn}
        >
          Send
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "20px"
  },

  messages: {
    height: "60vh",
    overflowY: "auto",
    border:
      "1px solid #ddd",
    padding: "15px",
    borderRadius: "10px",
    marginBottom: "15px"
  },

  message: {
    padding: "10px",
    marginBottom: "10px",
    borderRadius: "10px",
    maxWidth: "70%"
  },

  bottom: {
    display: "flex",
    gap: "10px"
  },

  input: {
    flex: 1,
    padding: "12px"
  },

  btn: {
    background: "#3B2416",
    color: "white",
    border: "none",
    padding:
      "12px 20px",
    borderRadius: "8px"
  }
};

export default Chat;