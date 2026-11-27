import Link from "next/link";
import Logo from "./Logo";

export default function Navbar({
  active,
  fixed = false,
  children,
}: {
  active: "home" | "about";
  fixed?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <header className={`nav ${fixed ? "nav-fixed" : ""}`}>
      <Logo />
      <nav className="nav-links" aria-label="Primary">
        <Link href="/" className={active === "home" ? "on" : ""}>Home</Link>
        <Link href="/about" className={active === "about" ? "on" : ""}>About</Link>
      </nav>
      <div className="nav-right">
        <Link href="/#timetable" className="nav-m-join">JOIN</Link>
        <Link href={active === "home" ? "/about" : "/"} className="nav-m-link">{active === "home" ? "ABOUT" : "HOME"}</Link>
        {children}
      </div>
    </header>
  );
}
