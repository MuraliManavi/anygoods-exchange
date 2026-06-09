import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

function Navbar({
  user,
  logout,
  notifications,
  showNotif,
  setShowNotif,
  darkMode,
  setDarkMode
}) {
  const unreadCount =
    notifications?.filter(
      (n) => !n.read
    ).length || 0;

  return (
    <nav
      style={{
        ...styles.nav,
        background: darkMode
          ? "#1E1E1E"
          : "#ffffff"
      }}
    >
      <Link
        to="/"
        style={styles.brand}
      >
        <img
          src={logo}
          alt="AGE"
          style={styles.logo}
        />

        <div>
          <h2
            style={{
              ...styles.title,
              color: darkMode
                ? "#fff"
                : "#222"
            }}
          >
            AGE
          </h2>

          <p
            style={{
              ...styles.tagline,
              color: darkMode
                ? "#ccc"
                : "#777"
            }}
          >
            Any Goods Exchange
          </p>
        </div>
      </Link>

      <div style={styles.links}>
        <Link to="/">Home</Link>

        <Link to="/wishlist">
          Wishlist
        </Link>

        <Link to="/inbox">
          Inbox
        </Link>

        <Link to="/admin">
          Admin
        </Link>
      </div>

      <div style={styles.right}>
        <Link
          to="/add"
          style={styles.sellBtn}
        >
          + Sell Item
        </Link>

        <button
          style={styles.themeBtn}
          onClick={() =>
            setDarkMode(
              !darkMode
            )
          }
        >
          {darkMode
            ? "☀️"
            : "🌙"}
        </button>

        <button
          style={styles.bell}
          onClick={() =>
            setShowNotif(
              !showNotif
            )
          }
        >
          🔔

          {unreadCount > 0 && (
            <span
              style={
                styles.badge
              }
            >
              {unreadCount}
            </span>
          )}
        </button>

        {user ? (
          <>
            <span
              style={{
                ...styles.email,
                color: darkMode
                  ? "#fff"
                  : "#000"
              }}
            >
              {user.email}
            </span>

            <button
              style={
                styles.logout
              }
              onClick={logout}
            >
              Logout
            </button>
          </>
        ) : (
          <Link
            to="/login"
            style={
              styles.login
            }
          >
            Login
          </Link>
        )}
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    padding: "15px 40px",
    display: "flex",
    justifyContent:
      "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    boxShadow:
      "0 4px 20px rgba(0,0,0,.08)",
    position: "sticky",
    top: 0,
    zIndex: 999
  },

  brand: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    textDecoration: "none"
  },

  logo: {
    width: "55px",
    height: "55px",
    borderRadius: "50%"
  },

  title: {
    margin: 0
  },

  tagline: {
    margin: 0,
    fontSize: "12px"
  },

  links: {
    display: "flex",
    gap: "20px",
    flexWrap: "wrap",
    justifyContent:
      "center"
  },

  right: {
    display: "flex",
    gap: "15px",
    alignItems: "center"
  },

  sellBtn: {
    background: "#ff6b00",
    color: "#fff",
    textDecoration: "none",
    padding: "10px 18px",
    borderRadius: "10px",
    fontWeight: "bold"
  },

  themeBtn: {
    border: "none",
    background: "#ff6b00",
    color: "#fff",
    width: "42px",
    height: "42px",
    borderRadius: "50%",
    cursor: "pointer",
    fontSize: "18px"
  },

  bell: {
    border: "none",
    background:
      "transparent",
    fontSize: "22px",
    cursor: "pointer",
    position: "relative"
  },

  badge: {
    position: "absolute",
    top: "-5px",
    right: "-8px",
    background: "red",
    color: "white",
    borderRadius: "50%",
    padding: "2px 7px",
    fontSize: "11px"
  },

  logout: {
    background: "#ef4444",
    color: "#fff",
    border: "none",
    padding: "10px 14px",
    borderRadius: "8px",
    cursor: "pointer"
  },

  login: {
    textDecoration: "none"
  },

  email: {
    fontSize: "14px"
  }
};

export default Navbar;