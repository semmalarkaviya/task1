import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { EssentialServices } from "@/components/site/EssentialServices";
import { Packages } from "@/components/site/Packages";
import { InsuranceBanner } from "@/components/site/InsuranceBanner";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "RailPremium — Journey Beyond the Ordinary" },
      { name: "description", content: "Book India's most premium rail experiences in seconds. PNR status, train tracking, food, and curated holiday packages." },
      { property: "og:title", content: "RailPremium — Journey Beyond the Ordinary" },
      { property: "og:description", content: "Book India's most premium rail experiences in seconds." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <EssentialServices />
        <Packages />
        <InsuranceBanner />
      </main>
      <Footer />
    </div>
  );
}
