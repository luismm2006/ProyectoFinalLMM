import FeatureCard from "../FeatureCard/FeatureCard";
import "./Home.css";
import Video from "../../assets/VideoIntroHamburguesa.mp4";
export default function Home() {
  return (
    <div className="home-container">

      <section className="intro">
        <div className="intro-text">
            <h1>COMELOCO</h1>
            <p>Disfruta de una experiencia LOCA</p>
        </div>

        <video autoPlay muted loop className="intro-video">
            <source src={Video} type="video/mp4" />
        </video>
       </section>


      <section className="features">
        <FeatureCard 
          icon="⏱️"
          title="Personalización rápida"
          text="Crea tu hamburguesa perfecta en segundos."
        />

        <FeatureCard 
          icon="🥬"
          title="Ingredientes frescos"
          text="Solo productos de calidad y recién preparados."
        />

        <FeatureCard 
          icon="🔥"
          title="Sabor irresistible"
          text="Recetas únicas hechas al momento."
        />
      </section>

    </div>
  );
}
