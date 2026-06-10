import { MapPin, Navigation, Calendar, Armchair, ArrowLeftRight, Search } from "lucide-react";
import heroTrain from "@/assets/hero-train.jpg";

export function Hero() {
  return (
    <section className="relative">
      <div className="relative h-[560px] w-full overflow-hidden">
        <img
          src={heroTrain}
          alt="Premium train running through Indian countryside"
          className="absolute inset-0 h-full w-full object-cover"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-black/20" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-20 text-center">
          <h1 className="text-white font-display font-bold text-4xl md:text-5xl drop-shadow-lg">
            Journey Beyond the Ordinary
          </h1>
          <p className="mt-3 text-white/90 text-sm md:text-base">
            Book India's most premium rail experiences in seconds.
          </p>
        </div>

        <div className="absolute left-1/2 -translate-x-1/2 bottom-20 w-[min(1100px,92%)] z-10">
          <SearchForm />
        </div>
      </div>
    </section>
  );
}

function SearchForm() {
  return (
    <form className="bg-card rounded-xl shadow-2xl p-5 md:p-6 grid grid-cols-1 md:grid-cols-[1fr_auto_1fr_1fr_1fr_auto] gap-4 items-end">
      <Field label="FROM" icon={<MapPin className="h-4 w-4 text-primary" />} value="New Delhi (NDLS)" />
      <button
        type="button"
        aria-label="Swap"
        className="hidden md:flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-primary hover:bg-accent transition-colors self-end mb-1"
      >
        <ArrowLeftRight className="h-4 w-4" />
      </button>
      <Field label="TO" icon={<Navigation className="h-4 w-4 text-primary" />} value="Mumbai Central (MMCT)" />
      <Field label="DATE" icon={<Calendar className="h-4 w-4 text-primary" />} placeholder="mm/dd/yyyy" type="date" />
      <Field label="CLASS" icon={<Armchair className="h-4 w-4 text-primary" />} value="Executive Class (EC)" />
      <button
        type="submit"
        className="h-12 px-8 rounded-md bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors inline-flex items-center justify-center gap-2"
      >
        <Search className="h-4 w-4" />
        Search
      </button>
    </form>
  );
}

function Field({
  label,
  icon,
  value,
  placeholder,
  type = "text",
}: {
  label: string;
  icon: React.ReactNode;
  value?: string;
  placeholder?: string;
  type?: string;
}) {
  return (
    <label className="block">
      <span className="block text-[11px] font-semibold tracking-wider text-muted-foreground mb-1.5">
        {label}
      </span>
      <div className="flex items-center gap-2 rounded-md border border-input bg-background px-3 h-12">
        {icon}
        <input
          type={type}
          defaultValue={value}
          placeholder={placeholder}
          className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none"
        />
      </div>
    </label>
  );
}
