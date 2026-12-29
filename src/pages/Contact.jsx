import ContactForm from "../components/ContactForm";
import { siteInfo } from "../data/siteInfo";
import "../styles/Contact.css";

export default function Contact() {
  return (
    <section className="contact">
      <div>
        <h1>Contact us</h1>
        <p>{siteInfo.address}</p>
        <p><a href={`tel:${siteInfo.phone.replace(/\s/g, "")}`}>{siteInfo.phone}</a></p>
        <p><a href={`mailto:${siteInfo.email}`}>{siteInfo.email}</a></p>
        <p>{siteInfo.hours}</p>
        <div className="socials">
          {siteInfo.socials.map((s) => (
            <a key={s.label} href={s.url} target="_blank" rel="noreferrer">{s.label}</a>
          ))}
        </div>
      </div>
      <ContactForm />
    </section>
  );
}