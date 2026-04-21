import { PopUp } from "../../components/PopUp/PopUp";
import type { ProfileResponse } from "../../types/profile";
import { useProfile } from "./Hooks/useProfile";
import "./Profile.css";
import { useEffect, useState } from "react";

export default function Profile() {
  const [profile, setProfile] = useState<ProfileResponse | null>(null);
  const [error, setError] = useState<string>("");
  const [form, setForm] = useState({ name: "", email: "" });
  
  const { handleUpdateProfile, formError, setFormError, validateForm, showPopup, optionsPopup, loadingProfile } = useProfile({
    setProfile,
    setError
  });

  useEffect(() => {
    if (profile) {
      setForm({
        name: profile.name,
        email: profile.email
      });
    }
  }, [profile]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const updated = { ...form, [e.target.name]: e.target.value };
    setForm(updated);
    const errorMsg = validateForm(updated);
    setFormError(errorMsg);
  };

  // Si hay error o está loading, mostrar loader y mensaje
  if (loadingProfile || error) {
    return (
      <div className="profile-container">
        <div className="loader-container">
          <div className="dots">
            <div className="dot"></div>
            <div className="dot"></div>
            <div className="dot"></div>
            <div className="dot"></div>
            <div className="dot"></div>
          </div>
          <div className="dots2">
            <div className="dot2"></div>
            <div className="dot2"></div>
            <div className="dot2"></div>
            <div className="dot2"></div>
            <div className="dot2"></div>
          </div>
          <div className="circle"></div>
        </div>
        {error && <p className="error-message">{error}</p>}
      </div>
    );
  }
  return (
    <div className="profile-container">
      <h1 className="profile-title">Mi perfil</h1>

      <div className="profile-box">
        <div className="profile-header">
          <span>Nombre</span>
          <span>Correo electrónico</span>
          <span>Puntos</span>
        </div>

        <div className="profile-data">
          <span>{profile?.name}</span>
          <span>{profile?.email}</span>
          <span>{profile?.points}</span>
        </div>
      </div>

      <h2 className="edit-title">Editar Perfil</h2>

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
