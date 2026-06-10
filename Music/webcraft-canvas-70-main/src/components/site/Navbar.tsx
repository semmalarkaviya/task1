import { Link } from "@tanstack/react-router";

const navItems = [
  { label: "Trains", active: true },
  { label: "Holidays", active: false },
  { label: "Loyalty", active: false },
  { label: "Help", active: false },
];

export function Navbar() {
  return (
    <header className="w-full bg-background border-b border-border">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="text-primary font-display font-bold text-xl tracking-tight">
          RailPremium
        </Link>
        <nav className="hidden md:flex items-center gap-10">
          {navItems.map((item) => (
            <a
              key={item.label}
              href="#"
              className={`text-sm font-medium pb-1 transition-colors ${
                item.active
                  ? "text-primary border-b-2 border-primary"
                  : "text-foreground/80 hover:text-primary"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <a href="#" className="text-sm font-medium text-foreground/80 hover:text-primary">
            Login
          </a>
          <a
            href="#"
            className="inline-flex items-center justify-center rounded-md bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            Sign Up
          </a>
        </div>
      </div>
    </header>
  );
}
