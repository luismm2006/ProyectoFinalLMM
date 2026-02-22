import "./Register.css";
import { useForm, type SubmitHandler } from "react-hook-form";
import type { RegisterInputs } from "../../types/types";
import { Link } from "react-router-dom";

export default function Register() {
  const { register, handleSubmit, watch, formState: { errors } } = useForm<RegisterInputs>();

  const onSubmit: SubmitHandler<RegisterInputs> = (data) => {
    const { repeatPassword, ...dataToSend } = data;
    console.log("Datos enviados al backend:", dataToSend);
  };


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
            {...register("usuario", { required: "El usuario es obligatorio" })}
          />
          {errors.usuario && <p className="error">{errors.usuario.message}</p>}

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
            
          <button type="submit" className="register-btn">Registrarse</button>
        </form>
      </div>
    </div>
  );
}
