import { Link, useNavigate } from "react-router-dom";
import "./Sliderbar.css";

function Sidebar() {

  const nivel = localStorage.getItem("nivel");
  const nombre = localStorage.getItem("nombre");
  const navigate = useNavigate();

  const logout = () => {

    //  eliminar datos de sesión
    localStorage.removeItem("token");
    localStorage.removeItem("nivel");
    localStorage.removeItem("nombre");

    // redirigir al login
    navigate("/");

  };

  return (
    <div className="sidebar">

      <div className="sidebar-header">
        <h3>Sistema</h3>
        <p>{nombre}</p>
      </div>

      <ul className="sidebar-menu">

        <li>
          <Link to="/dashboard">Dashboard</Link>
        </li>

        {/* SOLO NIVEL ALTO */}
        {nivel === "alto" && (
          <li>
            <Link to="/usuarios">Registrar usuarios</Link>
          </li>
        )}

        <li>
          <Link to="/territorios">Territorios</Link>
        </li>

        <li>
          <Link to="/reportes">Reportes</Link>
        </li>

      </ul>

      {/* BOTON LOGOUT */}
      <div className="sidebar-footer">
        <button className="logout-btn" onClick={logout}>
          Cerrar sesión
        </button>
      </div>

    </div>
  );
}

export default Sidebar;