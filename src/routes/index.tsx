import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/landing/Nav";
import { Hero } from "@/components/landing/Hero";
import { Features } from "@/components/landing/Features";
import { CTA } from "@/components/landing/CTA";
import { Footer } from "@/components/landing/Footer";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "HumanoidVerify — The Universal Standard for Humanoid Authentication" },
      {
        name: "description",
        content: "Cryptographic identity for the robotics era. Proof of personhood, silicon attestation, and regulatory-grade compliance for humanoid robots.",
      },
      { property: "og:title", content: "HumanoidVerify — Humanoid Authentication Protocol" },
      { property: "og:description", content: "Cryptographic identity for the robotics era." },
    ],
  }),
});

function Index() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Nav />
      <Hero />
      <Features />
      <CTA />
      <Footer />
    </main>
  );
}
