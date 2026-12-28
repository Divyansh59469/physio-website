import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Activity } from "lucide-react";
import "../styles/Navbar.css";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/contact", label: "Contact Us" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const closeMenu = () => setIsOpen(false);

  return (
    <header className="navbar">
      <Link to="/" className="logo" onClick={closeMenu}>
        <Activity size={28} /> PhysioCare
      </Link>

      <button
        className="menu-btn"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle menu"
        aria-expanded={isOpen}
      >
        {isOpen ? <X /> : <Menu />}
      </button>

      <nav className={isOpen ? "nav-links open" : "nav-links"}>
        {links.map((link) => (
          <NavLink key={link.to} to={link.to} onClick={closeMenu}>
            {link.label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}