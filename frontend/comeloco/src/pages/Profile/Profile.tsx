import Loading from "../../components/Loading/Loading";
import { PopUp } from "../../components/PopUp/PopUp";
import { useProfile } from "./Hooks/useProfile";
import "./Profile.css";
import { useState } from "react";

export default function Profile() {
  
  const [error, setError] = useState<string>("");
  const { handleUpdateProfile, formError, setFormError, validateForm, setForm,showPopup, profile, form, optionsPopup, loadingProfile } = useProfile({
    setError
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const updated = { ...form, [e.target.name]: e.target.value };
    setForm(updated);
    const errorMsg = validateForm(updated);
    setFormError(errorMsg);
  };

  // Si está loading, mostrar loader y mensaje
   if (loadingProfile) {
      return <Loading />;
    }
    
    if(profile === null) {
      return <p className="empty-history">{error}</p>;
    }
    
    return (
      <div className="profile-container">
      <h1 className="profile-title">Mi perfil</h1>

      <div className="profile-box">
        <div className="profile-header">
          <span>Nombre</span>
          <span>Correo electrónico</span>
          <span>ComePuntos</span>
        </div>

        <div className="profile-data">
          <span>{profile?.name}</span>
          <span>{profile?.email}</span>
          <span>{profile?.points}</span>
        </div>
      </div>

      <h2 className="edit-title">Editar Perfil</h2>

      {error && <p className="error-message">{error}</p>}
      <div className="edit-box">
        <label>Usuario:</label>
        <input
          type="text"
          name="name"
          value={form.name ?? ""}
          onChange={handleChange}
        />

        <label>Correo electrónico:</label>
        <input
          type="email"
          name="email"
          value={form.email ?? ""}
          onChange={handleChange}
        />
        {formError && <p className="error">{formError}</p>}

        <button className="btn-update" disabled={formError !== "" || (form.name === profile?.name && form.email === profile?.email)} onClick={() => handleUpdateProfile(form)}>
          Actualizar
        </button>
        {showPopup && (
          <PopUp
            text={optionsPopup.text}
            message={optionsPopup.message}
            route={optionsPopup.route}
            visible={optionsPopup.visible}
          />
        )}
      </div>
    </div>
  );
}
