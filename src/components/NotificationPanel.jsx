import {
  ref,
  remove,
  update
} from "firebase/database";

import {
  auth,
  db
} from "../firebase";

function NotificationPanel({
  notifications
}) {
  const user =
    auth.currentUser;

  const markRead = async (
    id
  ) => {
    if (!user) return;

    await update(
      ref(
        db,
        `notifications/${user.uid}/${id}`
      ),
      {
        read: true
      }
    );
  };

  const deleteNotification =
    async (id) => {
      if (!user) return;

      await remove(
        ref(
          db,
          `notifications/${user.uid}/${id}`
        )
      );
    };

  return (
    <div style={styles.panel}>
      <h3>
        Notifications 🔔
      </h3>

      {notifications.length ===
        0 && (
        <p>
          No Notifications
        </p>
      )}

      {notifications.map(
        (n) => (
          <div
            key={n.id}
            style={{
              ...styles.card,
              background:
                n.read
                  ? "#f5f5f5"
                  : "#FFF2D8"
            }}
          >
            <p>
              {n.text}
            </p>

            <small>
              {new Date(
                n.time
              ).toLocaleString()}
            </small>

            <div
              style={
                styles.actions
              }
            >
              {!n.read && (
                <button
                  style={
                    styles.readBtn
                  }
                  onClick={() =>
                    markRead(
                      n.id
                    )
                  }
                >
                  Mark Read
                </button>
              )}

              <button
                style={
                  styles.deleteBtn
                }
                onClick={() =>
                  deleteNotification(
                    n.id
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
  );
}

const styles = {
  panel: {
    position: "absolute",
    top: "75px",
    right: "20px",
    width: "350px",
    maxHeight: "500px",
    overflowY: "auto",
    background: "#FFF8EE",
    padding: "15px",
    borderRadius: "15px",
    boxShadow:
      "0 6px 20px rgba(0,0,0,.15)",
    zIndex: 999
  },

  card: {
    padding: "10px",
    borderRadius: "10px",
    marginTop: "10px"
  },

  actions: {
    display: "flex",
    gap: "10px",
    marginTop: "10px"
  },

  readBtn: {
    background: "#2196F3",
    color: "white",
    border: "none",
    padding: "8px 12px",
    borderRadius: "8px",
    cursor: "pointer"
  },

  deleteBtn: {
    background: "#E53935",
    color: "white",
    border: "none",
    padding: "8px 12px",
    borderRadius: "8px",
    cursor: "pointer"
  }
};

export default NotificationPanel;