import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

function Navbar({
  user,
  logout,
  notifications,
  showNotif,
  setShowNotif
}) {
  const unreadCount =
    notifications.filter(
      (n) => !n.read
    ).length;

  return (
    <nav style={styles.nav}>
      <Link
        to="/"
        style={styles.logoWrap}
      >
        <img
          src={logo}
          alt="AGE"
          style={styles.logo}
        />

        <h2 style={styles.title}>
          AGE
        </h2>
      </Link>

      <div style={styles.links}>
        <Link to="/">
          Home
        </Link>

        <Link to="/add">
          Add Product
        </Link>

        <Link to="/my">
          My Products
        </Link>

        <Link to="/wishlist">
          Wishlist ❤️
        </Link>
        <Link to="/inbox">
          💬 Inbox
        </Link>
        <Link to="/admin">
          🛡 Admin
        </Link>
      </div>

      <div style={styles.right}>
        <button
          style={styles.bell}
          onClick={() =>
            setShowNotif(!showNotif)
          }
        >
          🔔

          {unreadCount > 0 && (
            <span
              style={styles.badge}
            >
              {unreadCount}
            </span>
          )}
        </button>

        {user ? (
          <>
            <span
              style={styles.email}
            >
              {user.email}
            </span>

            <button
              style={styles.logout}
              onClick={logout}
            >
              Logout
            </button>
          </>
        ) : (
          <Link
            to="/login"
            style={styles.login}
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
    background: "#FFF8EE",
    padding: "15px 25px",
    display: "flex",
    justifyContent:
      "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    boxShadow:
      "0 4px 12px rgba(0,0,0,.08)"
  },

  logoWrap: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    textDecoration: "none"
  },

  logo: {
    width: "50px",
    height: "50px",
    borderRadius: "50%"
  },

  title: {
    color: "#3B2416",
    margin: 0
  },

  links: {
    display: "flex",
    gap: "15px"
  },

  right: {
    display: "flex",
    alignItems: "center",
    gap: "10px"
  },

  bell: {
    position: "relative",
    border: "none",
    background: "transparent",
    fontSize: "22px",
    cursor: "pointer"
  },

  badge: {
    position: "absolute",
    top: "-8px",
    right: "-8px",
    background: "red",
    color: "white",
    borderRadius: "50%",
    padding: "2px 7px",
    fontSize: "12px"
  },

  logout: {
    background: "#E53935",
    color: "white",
    border: "none",
    padding: "10px 15px",
    borderRadius: "10px"
  },

  login: {
    textDecoration: "none",
    color: "#3B2416",
    fontWeight: "bold"
  },

  email: {
    fontSize: "14px"
  }
};

export default Navbar;