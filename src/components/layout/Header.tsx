import { NavLink } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useState } from "react";
import logo from "../../assets/LogoComeLoco.png";
      
export default function Header() {
  const { token, logout, role } = useAuth();
  const [showPopup, setShowPopup] = useState(false);

  return (
    <>
      <header className="navbar">

        <div className="logo">
            <img src={logo} alt="Logo Come Loco" className="logo-img" />
            <span>COME LOCO</span>
        </div>

        <nav>
          <NavLink to="/" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
            Inicio
          </NavLink>

          <NavLink to="/menu" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
            Carta
          </NavLink>

          <NavLink to="/offer" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
            Ofertas
          </NavLink>

          {token ? (
            role === "admin" ? (
              <>
                <NavLink to="/menucategory" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                  Categorias
                </NavLink>
                <NavLink to="/profile" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                  Perfil
                </NavLink>
                <button className="btn-logout" onClick={() => setShowPopup(true)}>
                  Cerrar Sesión
                </button>
              </>
            ) : (
              <>
                <NavLink to="/cart" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                  Carrito
                </NavLink>

                <NavLink to="/history" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                  Historial
                </NavLink>

                <NavLink to="/profile" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                  Perfil
                </NavLink>

                <button className="btn-logout" onClick={() => setShowPopup(true)}>
                  Cerrar Sesión
                </button>
              </>
            )
          ) : (
            <>
              <NavLink to="/login" className={({ isActive }) => isActive ? "nav-link active" : "nav-link btn-login"}>
                Iniciar Sesión
              </NavLink>

              <NavLink to="/register" className={({ isActive }) => isActive ? "nav-link active" : "nav-link btn-register"}>
                Crear Cuenta
              </NavLink>
            </>
          )}
        </nav>
      </header>

      {showPopup && (
        <div className="logout-popup-overlay">
          <div className="logout-popup">
            <h3>¿Realmente deseas cerrar sesión?</h3>

            <div className="popup-buttons">
              <button className="popup-confirm" 
                onClick={() => { 
                    logout(); 
                    setShowPopup(false); 
                }}
              >
                Cerrar sesión
              </button>

              <button className="popup-cancel" onClick={() => setShowPopup(false)}>
                Volver
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
