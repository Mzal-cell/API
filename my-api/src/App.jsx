// import "./App.css";
// import UserList from "./components/UserList";

// function App() {
//   return (
//     <div className="container">
//       <h1>User Directory</h1>
//       <UserList />
//     </div>
//   );
// }

// export default App;


// import { useState } from "react";
// import ProductList from "./components/ProductList";
// import Cart from "./components/Cart";
// import CartCounter from "./components/CartCounter"; // Import the new component

// function App() {
//   const [cart, setCart] = useState([]);

//   return (
//     <div style={{ fontFamily: "Arial, sans-serif", padding: "20px" }}>
//       <h1>My Phone Tech Store</h1>
//       <hr />
//       <CartCounter /> 
//       <hr />
//       <div style={{ display: "flex", justifyContent: "space-between" }}>
//         <ProductList cart={cart} setCart={setCart} />
//         <Cart cart={cart} />
//       </div>
//     </div>
//   );
// }

// export default App;





import NotificationContainer from './components/Notification';
import Demo from './components/Demo';

function App() {
  return (
    <div className="App">
      <NotificationContainer />
      <Demo />
      
      {/* CSS for the animation bonus */}
      <style>{`
        @keyframes slideIn {
          from { transform: translateX(100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
      `}</style>
    </div>
  );
}

export default App;