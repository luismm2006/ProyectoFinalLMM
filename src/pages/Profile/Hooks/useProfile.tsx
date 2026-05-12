import { useState, useEffect } from "react";
import type { ProfileResponse, ProfileUpdateRequest } from "../../../types/profile";
import { getProfile, putUpdateProfile } from "../../../services/profileService";
import { useAuth } from "../../../context/AuthContext";

interface useProfileType {
  setError: (error: string) => void;
}

export const useProfile = ({ setError }: useProfileType) => {
  const { token, loading } = useAuth();
  const [loadingProfile, setLoadingProfile] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [formError, setFormError] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  const [profile, setProfile] = useState<ProfileResponse | null>(null);
  const [form, setForm] = useState({ name: "", email: "" });
  const [optionsPopup, setOptionsPopup] = useState({
    text: "",
    message: "",
    route: "",
    visible: false
  });

  const handleGetProfile = async (): Promise<ProfileResponse | null> => {
    try {
      const res: ProfileResponse = await getProfile(token!);
      setProfile(res);
      setLoadingProfile(false);
      return res;
    } catch (error) {
       if (error instanceof TypeError && error.message === "Failed to fetch") {
        setError("No se pudo conectar con el servidor. Inténtalo más tarde.");
        setLoadingProfile(false);
        return null;
      }
      setError(error instanceof Error ? error.message : "No se puede cargar el perfil en este momento.");
      setLoadingProfile(false);
      return null;
    }
  };

  useEffect(() => {
    if (loading) return;
    if (!token) return;

    setLoadingProfile(true);
    handleGetProfile();
  }, [token, loading]);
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

  const handleUpdateProfile = async (
    infoProfileUpdate: ProfileUpdateRequest
  ): Promise<ProfileResponse | null> => {
    setIsUpdating(true);
    try {
      const res: ProfileResponse = await putUpdateProfile(infoProfileUpdate, token!);
      setProfile(res);

      setOptionsPopup({
        text: "Perfil actualizado",
        message: "Tu perfil se ha actualizado correctamente. Debes volver a iniciar sesión.",
        route: "/login",
        visible: true
      });
      setShowPopup(true);
      return res;
    } catch (error) {
      if (error instanceof TypeError && error.message === "Failed to fetch") {
        setError("No se pudo conectar con el servidor. Inténtalo más tarde.");
        return null;
      }
      setError(error instanceof Error ? error.message : "No se puede actualizar el perfil en este momento.");
      return null;
    } finally {
      setIsUpdating(false);
    }
  };
  const validateForm = (form: { name: string; email: string })=> {
    if (!form.name.trim() || !form.email.trim()) {
      return "Todos los campos son obligatorios";
    }

    if (!form.email.endsWith("@gmail.com")) {
      return "El correo debe ser @gmail.com";
    }

    return "";
  };
  
  return { handleGetProfile, handleChange, handleUpdateProfile, formError, form, profile, showPopup, optionsPopup, loadingProfile, isUpdating };
};
