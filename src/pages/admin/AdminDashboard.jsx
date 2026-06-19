import { Link } from "react-router-dom";

function AdminDashboard() {
  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">
        Admin Dashboard
      </h1>

      <div className="row g-4">

        <div className="col-md-4">
          <div className="card shadow h-100">
            <div className="card-body text-center">
              <h4>Products</h4>
              <p>Manage all cafe products.</p>

              <Link
                to="/admin/products"
                className="btn btn-primary"
              >
                Manage Products
              </Link>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow h-100">
            <div className="card-body text-center">
              <h4>Add Product</h4>
              <p>Add new coffee or cake.</p>

              <Link
                to="/admin/add-product"
                className="btn btn-success"
              >
                Add Product
              </Link>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow h-100">
            <div className="card-body text-center">
              <h4>Orders</h4>
              <p>View and manage customer orders.</p>

              <Link
                to="/admin/orders"
                className="btn btn-warning"
              >
                Manage Orders
              </Link>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default AdminDashboard;