"use client";

import SpotlightCard from "@/components/ui/SpotlightCard";
import { Cpu, Sparkles, Headphones } from "lucide-react";

/**
 * WhyChooseUs showcases the core reasons clients should choose Wave Agency.
 * It leverages the SpotlightCard component to create interactive cards
 * that respond to cursor movement with a subtle glow. Each card
 * emphasizes a key differentiator: performance & SEO, design &
 * expérience, et support & maintenance.
 */
export default function WhyChooseUs() {
  return (
    <section className="container py-20">
      <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-poppins font-bold text-white">Pourquoi nous choisir&nbsp;?</h2>
        <p className="mt-3 max-w-2xl mx-auto text-zinc-300">
          Notre méthode, nos compétences et notre passion nous permettent de
          créer des expériences web uniques et performantes.
        </p>
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        <SpotlightCard
          icon={Cpu}
          title="Performance & SEO"
          description="Nos sites sont rapides, accessibles et optimisés pour le référencement naturel. Votre visibilité en dépend."
        />
        <SpotlightCard
          icon={Sparkles}
          title="Design & Expérience"
          description="Nous imaginons des interfaces élégantes et immersives qui renforcent votre marque et convertissent vos visiteurs."
        />
        <SpotlightCard
          icon={Headphones}
          title="Support & Suivi"
          description="Un accompagnement complet : conseils, maintenance et évolutions pour que votre site reste toujours performant."
        />
      </div>
    </section>
  );
}