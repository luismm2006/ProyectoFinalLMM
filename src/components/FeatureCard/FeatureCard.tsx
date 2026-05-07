interface Props {
  icon: string;
  title: string;
  text: string;
}
import "./FeatureCard.css";
export default function FeatureCard({ icon, title, text }: Props) {
  return (
    <div className="card">
      <div className="content">
        <div className="back">
          <div className="back-content">
            <div className="back-icon">{icon}</div>
            <strong>{title}</strong>
          </div>
        </div>
        <div className="front">
          <div className="img">
            <div className="circle" id="top"></div>
            <div className="circle" id="bottom"></div>
          </div>
          <div className="front-content">
            <div className="description">
              <p className="card-text">{text}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
