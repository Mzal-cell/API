export default function Cart({ cart }) {
  // Calculate total price for a better user experience
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div style={styles.cartContainer}>
      <h2 style={styles.title}>YOUR SHOPPING CART</h2>
      
      {cart.length === 0 ? (
        <div style={styles.emptyState}>
           <p>🛒 Your cart is currently empty.</p>
           <p style={{ fontSize: "0.8rem", color: "#888" }}>Add some phones to see them here!</p>
        </div>
      ) : (
        <>
          <div style={styles.list}>
            {cart.map((item, index) => (
              <div key={index} style={styles.item}>
                <span>{item.name}</span>
                <span style={styles.price}>Ksh {item.price.toLocaleString()}</span>
              </div>
            ))}
          </div>
          
          <div style={styles.totalSection}>
            <hr />
            <div style={styles.totalRow}>
              <strong>TOTAL:</strong>
              <strong style={styles.totalAmount}>Ksh {total.toLocaleString()}</strong>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

const styles = {
  cartContainer: {
    padding: "10px",
    flex: 1,
    backgroundColor: "#fff",
    borderLeft: "2px solid #eee",
    minHeight: "300px"
  },
  title: {
    color: "#333",
    fontSize: "1.2rem",
    marginBottom: "20px"
  },
  emptyState: {
    textAlign: "center",
    padding: "40px 0",
    color: "#555"
  },
  list: {
    display: "flex",
    flexDirection: "column",
    gap: "10px"
  },
  item: {
    display: "flex",
    justifyContent: "space-between",
    padding: "10px",
    backgroundColor: "#fcfcfc",
    border: "1px solid #f0f0f0",
    borderRadius: "4px"
  },
  price: {
    color: "#e67e22",
    fontWeight: "600"
  },
  totalSection: {
    marginTop: "20px"
  },
  totalRow: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: "1.2rem",
    marginTop: "10px"
  },
  totalAmount: {
    color: "#27ae60"
  }
};