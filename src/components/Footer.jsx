import { Link } from "react-router-dom";
import { siteInfo } from "../data/siteInfo";
import "../styles/Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div>
        <h3>{siteInfo.name}</h3>
        <p>{siteInfo.tagline}</p>
      </div>

      <div>
        <h4>Quick links</h4>
        <Link to="/">Home</Link>
        <Link to="/about">About Us</Link>
        <Link to="/contact">Contact Us</Link>
      </div>

      <div>
        <h4>Contact</h4>
        <p>{siteInfo.address}</p>
        <a href={`tel:${siteInfo.phone.replace(/\s/g, "")}`}>{siteInfo.phone}</a>
        <a href={`mailto:${siteInfo.email}`}>{siteInfo.email}</a>
        <p>{siteInfo.hours}</p>
      </div>

      <div>
        <h4>Follow us</h4>
        {siteInfo.socials.map((social) => (
          <a key={social.label} href={social.url} target="_blank" rel="noreferrer">
            {social.label}
          </a>
        ))}
      </div>
    </footer>
  );
}