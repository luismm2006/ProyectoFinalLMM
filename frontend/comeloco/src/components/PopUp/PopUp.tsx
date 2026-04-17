import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export const PopUp = ({ text, route, visible, message }: { text: string; route: string; visible: boolean; message: string }) => {
    const navigate = useNavigate();
    const {logout} = useAuth();

    const handleNavigate = () => {
        if(route === "/login"){
            logout();
        }
        navigate(route);
    }
    return (
        <div className="popup-overlay">
            <div className="popup">
                <h2>{text}</h2>
                <p>{message}</p>
                {visible ? (
                    <button onClick={handleNavigate}>Vale</button>
                    ) : null
                }
            </div>
        </div>
    );
}