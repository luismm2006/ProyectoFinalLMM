import { useState, useEffect } from "react";
import type { ProfileResponse, ProfileUpdateRequest } from "../../../types/profile";
import { getProfile, putUpdateProfile } from "../../../services/profileService";
import { useAuth } from "../../../context/AuthContext";
import { useNavigate } from "react-router-dom";

interface useProfileType {
  setProfile: (profile: ProfileResponse) => void;
  setError: (error: string) => void;
}

export const useProfile = ({ setProfile, setError }: useProfileType) => {
  const { token, loading, logout } = useAuth();
  const navigate = useNavigate();

  const [showPopup, setShowPopup] = useState(false);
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
      return res;
    } catch (error) {
      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError("Error desconocido al traer el perfil");
      }
      return null;
    }
  };

  useEffect(() => {
    if (loading) return;
    if (!token) return;

    handleGetProfile();
  }, [token, loading]);

  const handleUpdateProfile = async (
    infoProfileUpdate: ProfileUpdateRequest
  ): Promise<ProfileResponse | null> => {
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

      setTimeout(() => {
        logout();          
        navigate("/login"); 
      });

      return res;
    } catch (error) {
      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError("Error desconocido al actualizar el perfil");
      }
      return null;
    }
  };

  return { handleGetProfile, handleUpdateProfile, showPopup, optionsPopup };
};
