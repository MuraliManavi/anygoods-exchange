import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  ref,
  push,
  set,
  onValue,
  update
} from "firebase/database";

import { auth, db } from "../firebase";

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
      if (
        !text.trim()
      )
        return;

      const user =
        auth.currentUser;

      const newMsg =
        push(
          ref(
            db,
            `messages/${chatId}`
          )
        );

      await set(
        newMsg,
        {
          sender:
            user.uid,
          senderEmail:
            user.email,
          text,
          createdAt:
            Date.now()
        }
      );

      await update(
        ref(
          db,
          `chats/${chatId}`
        ),
        {
          lastMessage:
            text
        }
      );

      setText("");
    };

  return (
    <div
      style={
        styles.container
      }
    >
      <div
        style={
          styles.chatBox
        }
      >
        <div
          style={
            styles.header
          }
        >
          💬 AGE Chat
        </div>

        <div
          style={
            styles.messages
          }
        >
          {messages.map(
            (msg) => {
              const mine =
                msg.sender ===
                auth
                  .currentUser
                  ?.uid;

              return (
                <div
                  key={
                    msg.id
                  }
                  style={{
                    ...styles.message,
                    alignSelf:
                      mine
                        ? "flex-end"
                        : "flex-start",
                    background:
                      mine
                        ? "#ff6b00"
                        : "#2a2a2a"
                  }}
                >
                  {
                    msg.text
                  }
                </div>
              );
            }
          )}
        </div>

        <div
          style={
            styles.inputArea
          }
        >
          <input
            type="text"
            value={text}
            placeholder="Type a message..."
            onChange={(
              e
            ) =>
              setText(
                e.target
                  .value
              )
            }
            style={
              styles.input
            }
          />

          <button
            onClick={
              sendMessage
            }
            style={
              styles.sendBtn
            }
          >
            Send
          </button>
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
    padding: "30px",
    display: "flex",
    justifyContent:
      "center"
  },

  chatBox: {
    width: "100%",
    maxWidth: "900px",
    background:
      "#1e1e1e",
    borderRadius:
      "20px",
    overflow:
      "hidden",
    display: "flex",
    flexDirection:
      "column",
    height: "80vh"
  },

  header: {
    padding: "20px",
    background:
      "#ff6b00",
    color: "#fff",
    fontWeight:
      "bold",
    fontSize: "20px"
  },

  messages: {
    flex: 1,
    display: "flex",
    flexDirection:
      "column",
    gap: "10px",
    padding: "20px",
    overflowY:
      "auto"
  },

  message: {
    color: "#fff",
    padding:
      "12px 18px",
    borderRadius:
      "18px",
    maxWidth: "70%"
  },

  inputArea: {
    display: "flex",
    padding: "15px",
    gap: "10px",
    borderTop:
      "1px solid #333"
  },

  input: {
    flex: 1,
    padding: "14px",
    borderRadius:
      "12px",
    border:
      "1px solid #333",
    background:
      "#111",
    color: "#fff"
  },

  sendBtn: {
    background:
      "#ff6b00",
    color: "#fff",
    border: "none",
    padding:
      "14px 20px",
    borderRadius:
      "12px",
    cursor: "pointer",
    fontWeight:
      "bold"
  }
};

export default Chat;