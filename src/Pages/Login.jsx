import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../services/AuthService";
import "./Login.css";
import logo from "../assets/ima.jpeg";


function Login() {
  const [usuario, setUsuario] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const data = await login(usuario, password);
      localStorage.setItem("token", data.token);
    localStorage.setItem("nivel", data.usuario.nivel);
    localStorage.setItem("nombre", data.usuario.nombre);
      navigate("/dashboard");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-card">

      {/* LADO IZQUIERDO */}
<div className="login-image">
  <div className="login-image-content">

    {/* IMAGEN ARRIBA DE BIENVENIDA */}
    <div className="login-top-image">
      <img src={logo} alt="Logo" />
    </div>

    <h1 id="bn">Bienvenido(a)!</h1>
    <p>
      Plataforma de gestión administrativa diseñada para optimizar
      procesos y mejorar el control de tu organización.
    </p>

  </div>
</div>

        {/* LADO DERECHO */}
        <div className="login-form-container">
          <form onSubmit={handleLogin} className="login-form">

            {/* TEXTO SUPERIOR */}
            <div className="login-header">
              <span className="welcome-text">Hola de nuevo</span>
              <h2>Inicia sesión</h2>
              <p className="login-subtext">
                Ingresa tus credenciales para continuar
              </p>
            </div>

            <input
              type="text"
              placeholder="Usuario"
              value={usuario}
              onChange={(e) => setUsuario(e.target.value)}
              required
            />

            <input
              type="password"
              placeholder="Contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button type="submit">Ingresar</button>

            {/* TEXTO INFERIOR OPCIONAL */}
            <p className="login-footer-text">
              © 2026 Sistema Administrativo
            </p>

          </form>
        </div>

      </div>
    </div>
  );
}

export default Login;