import { Link } from "react-router-dom";
const Navbar = () => {
  const token = localStorage.getItem("token");

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <Link to="/" className="nav-link">
          Home
        </Link>
      </div>
      <div className="navbar-right">
        {!token && (
          <Link to="/login" className="nav-link">
            Login
          </Link>
        )}
        <Link to="/register" className="nav-link">
          Register
        </Link>
        <Link to="/add-recipe" className="nav-link">
          Add Recipe
        </Link>
        {token && <span className="status-pill">Logged in</span>}
        {token && (
          <button
            className="btn btn-ghost"
            onClick={() => {
              localStorage.removeItem("token");
              window.location.reload();
            }}
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
