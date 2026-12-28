import { approaches } from "../data/approaches";
import "../styles/Sections.css";

export default function Approaches() {
  return (
    <section className="section">
      <h2>Our approach and specializations</h2>
      <div className="card-grid">
        {approaches.map((item) => (
          <article className="card" key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}