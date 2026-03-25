import { useNavigate } from "react-router-dom";

export const PopUp = ({ text, route, visible, message }: { text: string; route: string; visible: boolean; message: string }) => {
    const navigate = useNavigate();
    return (
        <div className="popup-overlay">
            <div className="popup">
                <h2>{text}</h2>
                <p>{message}</p>
                {visible ? (
                    <button onClick={() => navigate(route)}>Vale</button>
                    ) : null
                }
            </div>
        </div>
    );
}