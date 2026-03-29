import { useReducer } from "react";

const initialState = { items: 0 };

function reducer(state, action) {
  switch (action.type) {
    case "add_item":
      return { items: state.items + 1 };
    case "remove_item":
      // Prevent items from going below 0
      return { items: state.items > 0 ? state.items - 1 : 0 };
    case "add_multiple":
      return { items: state.items + 5 };
    case "clear_cart":
      return initialState;
    default:
      throw new Error("Unknown action: " + action.type);
  }
}

export default function CartCounter() {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <div style={styles.counterContainer}>
      <h2>Shopping Cart Counter</h2>
      
      {/* Show message when cart is empty */}
      {state.items === 0 ? (
        <p style={{ color: "red" }}>Cart is empty</p>
      ) : (
        <p style={styles.itemCount}>Items in Cart: {state.items}</p>
      )}

      <div style={styles.buttonGroup}>
        <button onClick={() => dispatch({ type: "add_item" })}>
          Add Item
        </button>
        
        <button 
          onClick={() => dispatch({ type: "add_multiple" })}>
          Add 5 Items
        </button>

        <button 
          onClick={() => dispatch({ type: "remove_item" })}
          disabled={state.items === 0} // Disable if empty
        >
          Remove Item
        </button>

        <button onClick={() => dispatch({ type: "clear_cart" })}>
          Clear Cart
        </button>
      </div>
    </div>
  );
}

// Styling
const styles = {
  counterContainer: {
    border: "2px solid #614a4a",
    padding: "20px",
    backgroundColor: "#bbd331",
    margin: "20px 0",
    borderRadius: "8px",
    textAlign: "center"
  },
  itemCount: {
    fontSize: "1.5rem",
    fontWeight: "bold"
  },
  buttonGroup: {
    display: "flex",
    gap: "10px",
    justifyContent: "center",
    flexWrap: "wrap"
  }
};