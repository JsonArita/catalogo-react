import { Link, useNavigate } from "react-router-dom";

function Navbar() {

  const navigate = useNavigate();
  const user = localStorage.getItem("user");

  const handleLogout = () => {
    localStorage.removeItem("auth");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="navbar">

      {/* IZQUIERDA */}
      <div className="nav-left">
        <h2>🛍️ Catálogo</h2>
      </div>

      {/* CENTRO */}
      <div className="nav-center">
        <Link to="/">Inicio</Link>
        <Link to="/add">Agregar</Link>
      </div>

      {/* DERECHA */}
      <div className="nav-right">

        <div className="nav-user">
          <span className="avatar">
            {user?.charAt(0).toUpperCase()}
          </span>
          <span className="username">{user}</span>
        </div>

        <button className="logout-btn" onClick={handleLogout}>
          Salir
        </button>

      </div>

    </nav>
  );
}

export default Navbar;