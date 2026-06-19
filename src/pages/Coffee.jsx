import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import { getProducts } from "../api";

function Coffee({ cart, setCart }) {
  const [items, setItems] = useState([]);

  useEffect(() => {
    loadCoffee();
  }, []);

  const loadCoffee = async () => {
    const data = await getProducts();

    setItems(
      data.filter(
        (item) => item.category === "coffee"
      )
    );
  };

  return (
    <div className="container">
      <h2>Coffee Menu</h2>

      <div className="products">
        {items.map((item) => (
          <ProductCard
            key={item.id}
            item={item}
            cart={cart}
            setCart={setCart}
          />
        ))}
      </div>
    </div>
  );
}

export default Coffee;