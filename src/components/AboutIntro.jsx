import "../styles/Sections.css";

export default function AboutIntro() {
  return (
    <section className="section center">
      <h1>About PhysioCare</h1>
      <p>
        PhysioCare is a physiotherapy and rehabilitation center for people
        recovering from injury or surgery, or living with long-term pain.
      </p>
      <p>
        Your first visit covers your history, movement and goals. We then
        agree on a plan combining hands-on treatment, guided exercise and
        home routines, and review your progress as you go.
      </p>
      <div className="card-grid about-images">
        <img src="/images/clinic.jpg" alt="Treatment area" />
        <img src="/images/therapy.jpg" alt="Guided exercise session" />
      </div>
    </section>
  );
}