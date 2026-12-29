import { Link } from "react-router-dom";
import "../styles/Sections.css";

export default function CallToAction() {
  return (
    <section className="section center">
      <h2>Ready to start your recovery?</h2>
      <p>Book an assessment or send us your questions.</p>
      <p className="cta-action">
        <Link to="/contact?type=appointment" className="btn btn-primary">Book an appointment</Link>
      </p>
    </section>
  );
}