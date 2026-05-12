import { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function Cart() {

  const [cartItems, setCartItems] = useState([]);

  const navigate = useNavigate();

  const getCartItems = async () => {
    try {
      const response = await API.get("/cart");
      setCartItems(response.data);
    } catch (error) {
      console.error("Error fetching cart items:", error);
    }
  };

  const placeOrder = async () => {
    try {

      let total = 0;

      cartItems.forEach((item) => {
        total += item.price * item.quantity;
      });

      await API.post("/orders", {
        customerName: "Thara",
        totalAmount: total,
        status: "PLACED",
      });

      alert("Order Placed Successfully");

      navigate("/orders");

    } catch (error) {
      console.error("Error placing order:", error);
    }
  };

  useEffect(() => {
    getCartItems();
  }, []);

  return (
    <div style={{ padding: "40px" }}>

      <h2>Cart Page</h2>

      {cartItems.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        cartItems.map((item) => (
          <div key={item.id}>

            <h3>{item.productName}</h3>

            <p>Quantity: {item.quantity}</p>

            <p>₹ {item.price}</p>

            <hr />

          </div>
        ))
      )}

      {cartItems.length > 0 && (
        <button onClick={placeOrder}>
          Place Order
        </button>
      )}

    </div>
  );
}

export default Cart;