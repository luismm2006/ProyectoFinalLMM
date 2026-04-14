import { Link } from "react-router-dom";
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
          <Link to="/">Inicio</Link>
          <Link to="/menu">Carta</Link>
          <Link to="/offer">Ofertas</Link>

          {token ? (
            role === "admin" ? (
              <>
                <Link to="/profile">Perfil</Link>
                <button className="btn-logout" onClick={() => setShowPopup(true)}>
                  Cerrar Sesión
                </button>
              </>
            ) : (
              <>
                <Link to="/cart">Carrito</Link>
                <Link to="/history">Historial</Link>
                <Link to="/profile">Perfil</Link>
                <button className="btn-logout" onClick={() => setShowPopup(true)}>
                  Cerrar Sesión
                </button>
              </>
            )
          ) : (
            <>
              <Link className="btn-login" to="/login">Iniciar Sesión</Link>
              <Link className="btn-register" to="/register">Crear Cuenta</Link>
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
