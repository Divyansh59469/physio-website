import { services } from "../data/services";
import "../styles/Sections.css";

export default function Services() {
  return (
    <section className="section soft">
      <h2>Our services</h2>
      <div className="card-grid">
        {services.map(({ icon: Icon, title, text }) => (
          <article className="card" key={title}>
            <Icon size={32} />
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}