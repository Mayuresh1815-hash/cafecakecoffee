import { useEffect, useState } from "react";
import { getOrders } from "../api";

function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    const data = await getOrders();
    setOrders(data);
  };

  return (
    <div className="container">
      <h2>Orders</h2>

      {orders.map((order) => (
        <div key={order.id}>
          Order Total: ₹{order.total}
        </div>
      ))}
    </div>
  );
}

export default Orders;