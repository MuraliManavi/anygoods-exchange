function Footer() {
  return (
    <footer style={styles.footer}>
      <div style={styles.content}>
        <h2>AGE Marketplace</h2>

        <p>
          Buy • Sell • Exchange • Reuse
        </p>

        <div style={styles.links}>
          <span>Home</span>
          <span>Wishlist</span>
          <span>Inbox</span>
          <span>My Products</span>
        </div>

        <p style={styles.copy}>
          © 2026 AGE Marketplace
        </p>
      </div>
    </footer>
  );
}

const styles = {
  footer: {
    background: "#ffffff",
    marginTop: "60px",
    borderTop: "1px solid #eee"
  },

  content: {
    maxWidth: "1400px",
    margin: "0 auto",
    padding: "40px 20px",
    textAlign: "center"
  },

  links: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    margin: "20px 0",
    flexWrap: "wrap"
  },

  copy: {
    color: "#666"
  }
};

export default Footer;