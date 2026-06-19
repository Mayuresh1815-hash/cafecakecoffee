import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>☕ Cafe Coffee & Cake</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/coffee">Coffee Menu</Link>
        <Link to="/cakes">Cakes Menu</Link>
        <Link to="/cart">Cart</Link>
        <Link to="/orders">Orders</Link>
        <Link to="/admin">Admin</Link>
      </div>
    </nav>
  );
}

export default Navbar;