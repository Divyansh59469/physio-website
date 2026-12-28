import { experts } from "../data/experts";
import "../styles/Sections.css";

export default function Experts() {
  return (
    <section className="section soft">
      <h2>Meet our physiotherapists</h2>
      <div className="card-grid">
        {experts.map((expert) => (
          <article className="card expert" key={expert.name}>
            <div className="avatar" aria-hidden="true">
              {expert.name.replace("Dr. ", "").charAt(0)}
            </div>
            <h3>{expert.name}</h3>
            <p>{expert.role}</p>
            <p>{expert.qualification}</p>
          </article>
        ))}
      </div>
    </section>
  );
}