import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <h2>StudySprint</h2>

      <div className="links">
        <Link to="/">Home</Link>
        <Link to="/tasks">Tasks</Link>
        <Link to="/notes">Notes</Link>
        <Link to="/quotes">Quotes</Link>
        <Link to="/profile">Profile</Link>
        <Link to="/tools">Tools</Link>
      </div>
    </nav>
  );
}