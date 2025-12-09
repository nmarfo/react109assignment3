import { useContext } from "react";
import GlobalContext from "../state/globalContext";
import { Link } from "react-router-dom";

function Navbar() {
  const { user, cart } = useContext(GlobalContext);

  function getTotalItems() {
    let sum = 0;
    for (let i = 0; i < cart.length; i++) {
      sum += cart[i].quantity;
    }
    return sum;
  }

  return (
    <nav className="navbar navbar-expand-lg bg-dark bg-gradient" data-bs-theme="dark">
      <div className="container-fluid">
        <div className="navbar-brand text-white fw-bold fs-4">
          My Music Store
        </div>

        <div className="navbar-menu d-flex justify-content-between w-100">
          <ul className="navbar-nav">
            <li className="nav-item">
              <Link to="/" className="nav-link">Home</Link>
            </li>

            <li className="nav-item">
              <Link to="/catalog" className="nav-link">Catalog</Link>
            </li>

            <li className="nav-item">
              <Link to="/about" className="nav-link">About</Link>
            </li>

            <li className="nav-item">
              <Link to="/admin" className="nav-link">Admin</Link>
            </li>

            <li className="nav-item">
              <Link to="/cart" className="nav-link">Cart</Link>
            </li>
          </ul>

          <div className="d-flex align-items-center gap-3">
            <div className="text-white fw-semibold">{user.name}</div>
            <Link to="/cart" className="btn btn-outline-light">
              Cart ({getTotalItems()})
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
