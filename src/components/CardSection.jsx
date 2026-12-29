import "../styles/Sections.css";

export default function CardSection({ heading, items, soft }) {
  return (
    <section className={soft ? "section soft" : "section"}>
      <h2>{heading}</h2>
      <div className="card-grid">
        {items.map((item) => (
          <article className="card" key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}