const products = [
  { id: 1, name: "Phone", price: 30000 },
  { id: 2, name: "Phone 2", price: 30200 },
  { id: 3, name: "Phone 3", price: 30300 }
];

export default function ProductList({ cart, setCart }) {
  
  // Logic to add a product to the existing cart array
  function addToCart(product) {
    setCart([...cart, product]);
  }

  return (
    <div style={styles.container}>
      <h3 style={styles.title}>AVAILABLE PRODUCTS</h3>
      <div style={styles.grid}>
        {products.map((product) => (
          <div key={product.id} style={styles.card}>
            <p style={styles.productName}>
              <strong>{product.name}</strong>
            </p>
            <p style={styles.price}>Ksh {product.price.toLocaleString()}</p>
            <button 
              style={styles.button} 
              onClick={() => addToCart(product)}
            >
              ADD TO CART
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

// Basic styling
const styles = {
  container: {
    padding: "10px",
    flex: 1,
  },
  title: {
    borderBottom: "2px solid #eee",
    paddingBottom: "10px",
  },
  grid: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  card: {
    border: "1px solid #ddd",
    padding: "15px",
    borderRadius: "8px",
    backgroundColor: "#f9f9f9",
    boxShadow: "0 2px 4px rgba(0,0,0,0.05)"
  },
  productName: {
    margin: "0 0 5px 0",
    fontSize: "1.1rem"
  },
  price: {
    color: "#2ecc71",
    fontWeight: "bold",
    margin: "5px 0"
  },
  button: {
    backgroundColor: "#007bff",
    color: "white",
    border: "none",
    padding: "8px 12px",
    borderRadius: "4px",
    cursor: "pointer",
    fontWeight: "bold"
  }
};