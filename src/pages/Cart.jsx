import { placeOrder } from "../api";

function Cart({ cart, setCart }) {
  const total = cart.reduce(
    (sum, item) => sum + Number(item.price),
    0
  );

  const removeItem = (index) => {
    const updated = [...cart];
    updated.splice(index, 1);
    setCart(updated);
  };

  const handleOrder = async () => {
    await placeOrder({
      items: cart,
      total,
    });

    alert("Order Placed");
    setCart([]);
  };

  return (
    <div className="container">
      <h2>Cart</h2>

      {cart.map((item, index) => (
        <div key={index}>
          {item.name} - ₹{item.price}

          <button
            onClick={() => removeItem(index)}
          >
            Remove
          </button>
        </div>
      ))}

      <h3>Total: ₹{total}</h3>

      <button onClick={handleOrder}>
        Place Order
      </button>
    </div>
  );
}

export default Cart;