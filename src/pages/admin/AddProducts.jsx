import { useState } from "react";

function AddProduct() {
  const [product, setProduct] = useState({
    name: "",
    price: "",
    category: "Coffee",
    image: ""
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("http://localhost:3000/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(product)
      });

      if (response.ok) {
        alert("✅ Product Added Successfully!");

        // reset form
        setProduct({
          name: "",
          price: "",
          category: "Coffee",
          image: ""
        });
      } else {
        alert("❌ Failed to add product");
      }
    } catch (error) {
      console.log(error);
      alert("⚠️ Server not running");
    }

    setLoading(false);
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">

          <div className="card shadow p-4">

            <h3 className="text-center mb-4">
              Add New Product
            </h3>

            <form onSubmit={handleSubmit}>

              {/* Name */}
              <div className="mb-3">
                <label className="form-label">Product Name</label>
                <input
                  type="text"
                  className="form-control"
                  name="name"
                  value={product.name}
                  onChange={handleChange}
                  placeholder="Enter product name"
                  required
                />
              </div>

              {/* Price */}
              <div className="mb-3">
                <label className="form-label">Price</label>
                <input
                  type="number"
                  className="form-control"
                  name="price"
                  value={product.price}
                  onChange={handleChange}
                  placeholder="Enter price"
                  required
                />
              </div>

              {/* Category */}
              <div className="mb-3">
                <label className="form-label">Category</label>
                <select
                  className="form-select"
                  name="category"
                  value={product.category}
                  onChange={handleChange}
                >
                  <option value="Coffee">Coffee</option>
                  <option value="Cake">Cake</option>
                  <option value="Sandwich">Sandwich</option>
                </select>
              </div>

              {/* Image */}
              <div className="mb-3">
                <label className="form-label">Image URL</label>
                <input
                  type="text"
                  className="form-control"
                  name="image"
                  value={product.image}
                  onChange={handleChange}
                  placeholder="Paste image URL"
                />
              </div>

              {/* Button */}
              <button
                className="btn btn-success w-100"
                disabled={loading}
              >
                {loading ? "Adding..." : "Add Product"}
              </button>

            </form>

          </div>

        </div>
      </div>
    </div>
  );
}

export default AddProduct;