import { ShieldCheck } from "lucide-react";

export function InsuranceBanner() {
  return (
    <section className="bg-surface pb-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-primary text-primary-foreground rounded-2xl p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center gap-6">
          <div className="h-14 w-14 rounded-full bg-white/10 flex items-center justify-center shrink-0">
            <ShieldCheck className="h-7 w-7 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="font-display font-bold text-2xl">Worry-Free Travel Insurance</h3>
            <p className="text-primary-foreground/80 text-sm mt-2 max-w-xl">
              Protect your journey against cancellations and emergencies. Comprehensive coverage starting at just ₹0.45 per trip.
            </p>
          </div>
          <div className="flex flex-col items-end gap-2">
            <span className="text-xs text-primary-foreground/70">Starting @ ₹0.45</span>
            <button className="bg-cta text-cta-foreground font-semibold px-6 py-3 rounded-md hover:brightness-105 transition">
              Opt-in Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
