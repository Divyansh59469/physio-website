import { Link } from "react-router-dom";
import "../styles/Hero.css";

export default function Hero() {
  return (
    <section className="hero">
      <div>
        <h1>Get back to moving without pain</h1>
        <p>
          Personalised physiotherapy and rehabilitation for injuries,
          surgery recovery and long-term pain.
        </p>
        <div className="hero-actions">
          <Link to="/contact" className="btn btn-primary">Book an appointment</Link>
          <Link to="/about" className="btn btn-outline">About our center</Link>
        </div>
      </div>
      <img src="/images/hero.jpg" alt="Physiotherapist treating a patient" />
    </section>
  );
}