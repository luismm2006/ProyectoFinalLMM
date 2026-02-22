import "./Login.css";
import { Link } from "react-router-dom";
import{ useForm, type SubmitHandler } from "react-hook-form"
import type { LoginInputs } from "../../types/types";

export default function Login() {
  const { register, handleSubmit, formState: { errors } } = useForm<LoginInputs>();
  const onSubmit: SubmitHandler<LoginInputs> = (data) => { 
    console.log("Datos enviados:", data); 
  };
  return (
    <div className="login-container">
      <div className="login-box">
        <h1>Inicio de sesión</h1>
        <form onSubmit={handleSubmit(onSubmit)}>
          <label className="label-text">Usuario:</label>
          <input type="text" placeholder="Introduce tu usuario" {...register("usuario", { required: "El usuario es obligatorio" })}/>
          {errors.usuario && <p className="error">{errors.usuario.message}</p>}

          <label className="label-text">Correo electrónico:</label>
          <input type="email" placeholder="Introduce tu correo" {...register("email", { required: "El email es obligatorio" , pattern: {value: /^[a-zA-Z0-9._%+-]+@gmail\.com$/, message: "El correo debe ser un Gmail válido"}})}/>
          {errors.email && <p className="error">{errors.email.message}</p>}

          <label className="label-text">Contraseña:</label>
          <input type="password" placeholder="Introduce tu contraseña" {...register("password", { required: "La contraseña es obligatoria" })}/>
          {errors.password && <p className="error">{errors.password.message}</p>}

          <Link to={"/register"} className="register-text">¿No tienes cuenta?</Link>
          
          <button type="submit" className="login-btn">Iniciar Sesión</button>
        </form>
      </div>
    </div>
  );
}
