import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
      <a className="navbar-brand" href="/">
        MyPortfolio
      </a>

      <div className="navbar-nav ms-auto d-flex gap-3">
        <Link className="nav-link" href="/">Home</Link>
        <Link className="nav-link" href="/projects">Projects</Link>
        <Link className="nav-link" href="/contact">Contact</Link>
      </div>
    </nav>
  );
}