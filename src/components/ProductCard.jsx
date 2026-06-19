// function ProductCard({ item, cart, setCart }) {
//   const addToCart = () => {
//     setCart([...cart, item]);
//   };

//   return (
//     <div className="card">
//       <h3>{item.name}</h3>
//       <p>₹{item.price}</p>

//       <button onClick={addToCart}>
//         Add To Cart
//       </button>
//     </div>
//   );
// }

// export default ProductCard;
function ProductCard({ item, cart, setCart }) {
  const addToCart = () => {
    setCart([...cart, item]);
  };

  return (
    <div className="card">
      <img
        src={item.image}
        alt={item.name}
        className="product-image"
      />

      <h3>{item.name}</h3>

      <p>₹{item.price}</p>

      <button onClick={addToCart}>
        Add To Cart
      </button>
    </div>
  );
}

export default ProductCard;