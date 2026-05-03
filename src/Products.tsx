import { Link, Outlet } from "react-router";

function Products() {
  return (
    <div>
      <h1>Products Page</h1>

      <nav style={{ display: "flex", gap: "10px", marginBottom: "10px" }}>
        <Link to="electronics">Electronics</Link>
        <Link to="books">Books</Link>
      </nav>

      {/* Outlet renders the matched child route here */}
      <Outlet />
    </div>
  );
}

export default Products;
