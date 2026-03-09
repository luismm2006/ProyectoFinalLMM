interface Props {
  icon: string;
  title: string;
  text: string;
}
import "./FeatureCard.css";
export default function FeatureCard({ icon, title, text }: Props) {
  return (
    <div className="feature-card">
      <div className="icon">{icon}</div>
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}
