import { Routes, Route } from "react-router-dom";
import { useState } from "react";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Coffee from "./pages/Coffee";
import Cakes from "./pages/Cakes";
import Cart from "./pages/Cart";
import Orders from "./pages/Orders";
// import Admin from "./pages/Admin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageProducts from "./pages/admin/ManageProducts";
import AddProduct from "./pages/admin/AddProducts";
import ManageOrders from "./pages/admin/ManageOrders";

function App() {
  const [cart, setCart] = useState([]);

  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/coffee"
          element={
            <Coffee
              cart={cart}
              setCart={setCart}
            />
          }
        />

        <Route
          path="/cakes"
          element={
            <Cakes
              cart={cart}
              setCart={setCart}
            />
          }
        />

        <Route
          path="/cart"
          element={
            <Cart
              cart={cart}
              setCart={setCart}
            />
          }
        />

        <Route
          path="/orders"
          element={<Orders />}
        />

        <Route
          path="/admin"
          element={<AdminDashboard />}
        />
        <Route path="/admin" element={<AdminDashboard />} />

        <Route
          path="/admin/products"
          element={<ManageProducts />}
        />

        <Route
          path="/admin/add-product"
          element={<AddProduct />}
        />

        <Route
          path="/admin/orders"
          element={<ManageOrders />}
        />
      </Routes>

    </>
  );
}

export default App;