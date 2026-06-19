import { useEffect, useState } from "react";
import {
  getProducts,
  addProduct,
  deleteProduct,
} from "../api";

function Admin() {
  const [products, setProducts] = useState([]);

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] =
    useState("coffee");

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    const data = await getProducts();
    setProducts(data);
  };

  const handleAdd = async () => {
    if (!name || !price) {
      alert("Fill all fields");
      return;
    }

    await addProduct({
      name,
      price: Number(price),
      category,
    });

    setName("");
    setPrice("");

    loadProducts();
  };

  const handleDelete = async (id) => {
    await deleteProduct(id);
    loadProducts();
  };

  return (
    <div className="container">
      <h2>Admin Dashboard</h2>

      <h3>Add Product</h3>

      <input
        type="text"
        placeholder="Product Name"
        value={name}
        onChange={(e) =>
          setName(e.target.value)
        }
      />

      <br />
      <br />

      <input
        type="number"
        placeholder="Price"
        value={price}
        onChange={(e) =>
          setPrice(e.target.value)
        }
      />

      <br />
      <br />

      <select
        value={category}
        onChange={(e) =>
          setCategory(e.target.value)
        }
      >
        <option value="coffee">
          Coffee
        </option>

        <option value="cake">
          Cake
        </option>
      </select>

      <br />
      <br />

      <button onClick={handleAdd}>
        Add Product
      </button>

      <hr />

      <h3>All Products</h3>

      {products.map((product) => (
        <div
          key={product.id}
          style={{
            marginBottom: "10px",
          }}
        >
          {product.name} - ₹{product.price}
          {" "}
          ({product.category})

          <button
            onClick={() =>
              handleDelete(product.id)
            }
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default Admin;