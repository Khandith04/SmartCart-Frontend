import { useEffect, useState } from "react";
import API from "../services/api";

function Orders() {

  const [orders, setOrders] = useState([]);

  const getOrders = async () => {
    try {

      const response = await API.get("/orders");

      setOrders(response.data);

    } catch (error) {
      console.error("Error fetching orders:", error);
    }
  };

  useEffect(() => {
    getOrders();
  }, []);

  return (
    <div style={{ padding: "40px" }}>

      <h2>Orders</h2>

      {orders.length === 0 ? (
        <p>No Orders Found</p>
      ) : (
        orders.map((order) => (
          <div key={order.id}>

            <h3>{order.customerName}</h3>

            <p>Total: ₹ {order.totalAmount}</p>

            <p>Status: {order.status}</p>

            <hr />

          </div>
        ))
      )}

    </div>
  );
}

export default Orders;