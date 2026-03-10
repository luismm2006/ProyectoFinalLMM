import "./Login.css";
import { Link, useNavigate } from "react-router-dom";
import{ useForm, type SubmitHandler } from "react-hook-form"
import type { LoginInputs } from "../../types/types";
import { useState } from "react";
import { postLogin } from "../../services/authService";
import { useAuth } from "../../context/AuthContext";

export default function Login() {
  const { register, handleSubmit, formState: { errors } } = useForm<LoginInputs>();
  const { setToken } = useAuth();
  const [error, setError] = useState<string>("");
  const [showPopup, setShowPopup] = useState<boolean>(false);
  const navigate = useNavigate();
  
    const onSubmit: SubmitHandler<LoginInputs> = async (data) => {
      try {
        setError("");
        setShowPopup(false);
  
        const res = await postLogin(data);
        setToken(res.token);
  
        setShowPopup(true);
  
        setTimeout(() => {
          navigate("/home");
        }, 2000);
  
      } catch (error) {
        if (error instanceof Error) {
          setError(error.message);
        } else {
          setError("Error desconocido");
        }
      }
    };
  return (
    <div className="login-container">
      <div className="login-box">
        <h1>Inicio de sesión</h1>
        <form onSubmit={handleSubmit(onSubmit)}>
          <label className="label-text">Usuario:</label>
          <input type="text" placeholder="Introduce tu usuario" {...register("username", { required: "El usuario es obligatorio" })}/>
          {errors.username && <p className="error">{errors.username.message}</p>}

          <label className="label-text">Contraseña:</label>
          <input type="password" placeholder="Introduce tu contraseña" {...register("password", { required: "La contraseña es obligatoria" })}/>
          {errors.password && <p className="error">{errors.password.message}</p>}

          <Link to={"/register"} className="register-text">¿No tienes cuenta?</Link>
          {error && <p className="error">{error}</p>}

          <button type="submit" className="login-btn">Iniciar Sesión</button>
          <Link to={"/home"} className="back-btn">Volver</Link>
        </form>
      </div>
      {showPopup && (
        <div className="popup-overlay">
          <div className="popup-box">
            <h2>¡Inicio de sesión exitoso!</h2>
            <p>Serás redirigido al inicio en unos segundos...</p>
          </div>
        </div>
      )}
    </div>
  );
}
