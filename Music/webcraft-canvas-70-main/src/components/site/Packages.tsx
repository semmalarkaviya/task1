import { ArrowRight } from "lucide-react";
import bharat from "@/assets/pkg-bharat.jpg";
import desert from "@/assets/pkg-desert.jpg";
import hills from "@/assets/pkg-hills.jpg";

type Pkg = {
  image: string;
  title: string;
  badge: string;
  badgeTone: "amber" | "slate" | "primary";
  desc: string;
  price: string;
};

const packages: Pkg[] = [
  {
    image: bharat,
    title: "Bharat Gaurav",
    badge: "Best Seller",
    badgeTone: "amber",
    desc: "Heritage tour covering the iconic monuments of North India in luxury coaches.",
    price: "₹24,999",
  },
  {
    image: desert,
    title: "Desert Circuit",
    badge: "Limited Slots",
    badgeTone: "slate",
    desc: "Experience the golden sands of Rajasthan with private tent stays and camel safaris.",
    price: "₹32,500",
  },
  {
    image: hills,
    title: "Hill Stations",
    badge: "Seasonal",
    badgeTone: "primary",
    desc: "Misty mornings and toy train rides through the pristine hills of Darjeeling and Shimla.",
    price: "₹18,200",
  },
];

const badgeClasses: Record<Pkg["badgeTone"], string> = {
  amber: "bg-cta/30 text-amber-900 border-cta/40",
  slate: "bg-secondary text-secondary-foreground border-border",
  primary: "bg-primary text-primary-foreground border-primary",
};

export function Packages() {
  return (
    <section className="bg-surface pb-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-primary font-display font-bold text-2xl md:text-3xl">
              Holidays &amp; Packages
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              Curated journeys to the heart of India.
            </p>
          </div>
          <a href="#" className="text-primary text-sm font-semibold inline-flex items-center gap-1.5 hover:gap-2 transition-all">
            View All <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {packages.map((p) => (
            <PackageCard key={p.title} pkg={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

function PackageCard({ pkg }: { pkg: Pkg }) {
  return (
    <article className="bg-card rounded-xl border border-border overflow-hidden flex flex-col hover:shadow-xl transition-shadow">
      <div className="aspect-[16/10] overflow-hidden">
        <img
          src={pkg.image}
          alt={pkg.title}
          loading="lazy"
          className="h-full w-full object-cover hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="p-5 flex flex-col gap-3 flex-1">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-display font-bold text-lg text-foreground">{pkg.title}</h3>
          <span className={`text-[11px] font-semibold px-3 py-1 rounded-full border ${badgeClasses[pkg.badgeTone]}`}>
            {pkg.badge}
          </span>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed flex-1">{pkg.desc}</p>
        <div className="flex items-center justify-between pt-3 border-t border-border">
          <div>
            <span className="text-primary font-bold text-lg">{pkg.price}</span>
            <span className="text-xs text-muted-foreground">/person</span>
          </div>
          <button className="px-4 py-2 rounded-md border border-primary text-primary text-sm font-semibold hover:bg-primary hover:text-primary-foreground transition-colors">
            View Details
          </button>
        </div>
      </div>
    </article>
  );
}
