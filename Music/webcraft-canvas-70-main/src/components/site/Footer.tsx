import { Globe, Share2, Mail } from "lucide-react";

const columns = [
  { title: "Company", links: ["About Us", "Safety Information", "Carrier Partners", "Newsroom"] },
  { title: "Services", links: ["Ticket Booking", "Train Schedule", "Catering", "Cargo Services"] },
  { title: "Support", links: ["Privacy Policy", "Terms of Service", "Help Center", "Contact Us"] },
];

export function Footer() {
  return (
    <footer className="bg-surface border-t border-border">
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          <div>
            <h4 className="font-display font-bold text-primary text-lg">RailPremium</h4>
            <p className="text-sm text-muted-foreground mt-3 leading-relaxed">
              Elevating Indian rail travel with modern technology and hospitality. Trusted by millions since 2024.
            </p>
            <div className="flex items-center gap-3 mt-5">
              {[Globe, Share2, Mail].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="h-9 w-9 rounded-full flex items-center justify-center text-primary hover:bg-accent transition"
                  aria-label="social"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <h5 className="font-semibold text-primary mb-4">{col.title}</h5>
              <ul className="space-y-3">
                {col.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="text-sm text-muted-foreground hover:text-primary transition">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-border mt-10 pt-6 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-muted-foreground">
          <p>© 2024 RailPremium Transit. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5"><Globe className="h-3.5 w-3.5" /> English (India)</span>
            <span>₹ INR</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
