import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import { getProducts } from "../api";

function Cakes({ cart, setCart }) {
  const [items, setItems] = useState([]);

  useEffect(() => {
    loadCakes();
  }, []);

  const loadCakes = async () => {
    const data = await getProducts();

    setItems(
      data.filter(
        (item) => item.category === "cake"
      )
    );
  };

  return (
    <div className="container">
      <h2>Cakes Menu</h2>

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

export default Cakes;