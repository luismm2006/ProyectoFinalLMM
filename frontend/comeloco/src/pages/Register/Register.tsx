import "./Register.css";
import { useForm, type SubmitHandler } from "react-hook-form";
import type { RegisterInputs } from "../../types/types";
import { Link, useNavigate } from "react-router-dom";
import { postRegister } from "../../services/authService";
import { useState } from "react";

export default function Register() {
  const { register, handleSubmit, watch, formState: { errors } } = useForm<RegisterInputs>();
  const [error, setError] = useState<string>("");
  const [showPopup, setShowPopup] = useState<boolean>(false);
  const navigate = useNavigate();

  const onSubmit: SubmitHandler<RegisterInputs> = async (data) => {
    try {
      setError("");
      setShowPopup(false);

      await postRegister(data);

      setShowPopup(true);

      setTimeout(() => {
        navigate("/login");
      }, 2000);

    } catch (error) {
      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError("Error desconocido");
      }
    }
  };
  /** Para validar el repet password, asi se almacena del tiron la password*/
  const password = watch("password");

  return (
    <div className="register-container">
      <div className="register-box">
        <h1>Registrarse</h1>

        <form onSubmit={handleSubmit(onSubmit)}>

          <label className="label-text">Usuario:</label>
          <input
            type="text"
            placeholder="Introduce tu usuario"
            {...register("username", { required: "El usuario es obligatorio" })}
          />
          {errors.username && <p className="error">{errors.username.message}</p>}

          <label className="label-text">Correo electrónico:</label>
          <input
            type="email"
            placeholder="Introduce tu correo"
            {...register("email", {
              required: "El email es obligatorio",
              pattern: {
                value: /^[a-zA-Z0-9._%+-]+@gmail\.com$/,
                message: "El correo debe ser un Gmail válido"
              }
            })}
          />
          {errors.email && <p className="error">{errors.email.message}</p>}

          <label className="label-text">Contraseña:</label>
          <input
            type="password"
            placeholder="Introduce tu contraseña"
            {...register("password", {
              required: "La contraseña es obligatoria",
            })}
          />
          {errors.password && <p className="error">{errors.password.message}</p>}

          <label className="label-text">Repetir contraseña:</label>
          <input
            type="password"
            placeholder="Introduce de nuevo tu contraseña"
            {...register("repeatPassword", {
              required: "Debes repetir la contraseña",
              validate: value =>
                value === password || "Las contraseñas no coinciden"
            })}
          />
          {errors.repeatPassword && <p className="error">{errors.repeatPassword.message}</p>}

          <Link to={"/login"} className="login-text">¿Ya tienes una cuenta?</Link>

          {error && <p className="error">{error}</p>}

          <button type="submit" className="register-btn">Registrarse</button>
          <Link to={"/home"} className="home-text">Volver</Link>
        </form>
      </div>

      {showPopup && (
        <div className="popup-overlay">
          <div className="popup-box">
            <h2>¡Registro exitoso!</h2>
            <p>Serás redirigido al inicio de sesión en unos segundos...</p>
          </div>
        </div>
      )}
    </div>
  );
}
