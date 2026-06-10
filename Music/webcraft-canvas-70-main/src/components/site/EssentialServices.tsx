import { Ticket, TrainTrack, Utensils, Bus, type LucideIcon } from "lucide-react";

type Service = { icon: LucideIcon; title: string; desc: string };

const services: Service[] = [
  { icon: Ticket, title: "PNR Status", desc: "Check your ticket confirmation and seat info." },
  { icon: TrainTrack, title: "Track Train", desc: "Real-time location and arrival/departure info." },
  { icon: Utensils, title: "Order Food", desc: "Gourmet meals delivered right to your seat." },
  { icon: Bus, title: "Bus Booking", desc: "Last-mile connectivity with top bus operators." },
];

export function EssentialServices() {
  return (
    <section className="bg-surface py-16">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-primary font-display font-bold text-2xl md:text-3xl mb-8">
          Essential Services
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((s) => (
            <ServiceCard key={s.title} {...s} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ icon: Icon, title, desc }: Service) {
  return (
    <div className="bg-card rounded-xl border border-border p-6 hover:shadow-lg transition-shadow">
      <div className="h-10 w-10 rounded-md bg-accent flex items-center justify-center mb-6">
        <Icon className="h-5 w-5 text-primary" />
      </div>
      <h3 className="font-semibold text-foreground mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
    </div>
  );
}
