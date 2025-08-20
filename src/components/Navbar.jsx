import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  const s = ({ isActive }) => ({
    padding: "6px 10px",
    borderRadius: 8,
    border: "1px solid var(--border)",
    background: isActive ? "var(--primary)" : "var(--panel)",
    color: isActive ? "#051b0a" : "var(--text)",
    fontWeight: isActive ? 700 : 500,
  });
  return (
    <nav className="nav">
      <Link to="/" className="brand">📝 Static Blog</Link>
      <NavLink to="/" end style={s}>Home</NavLink>
    </nav>
  );
}
