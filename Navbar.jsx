import { Link } from "react-router-dom";

export default function Navbar() {

  return (
    <nav className="navbar">

      <div className="logo">
        PIASA
      </div>

      <ul>

        <li><Link to="/">Home</Link></li>

        <li><Link to="/about">About</Link></li>

        <li><Link to="/services">Services</Link></li>

        <li><Link to="/retailers">Retailers</Link></li>

        <li><Link to="/suppliers">Suppliers</Link></li>

        <li><Link to="/membership">Membership</Link></li>

        <li><Link to="/news">News</Link></li>

        <li><Link to="/contact">Contact</Link></li>

      </ul>

    </nav>
  );
}