import Hero from "./(site)/_components/Hero";
import { ServiceCard } from "./(site)/_components/ServiceCard";
import MagicBento from "@/components/bento/MagicBento";
import RollingGallery from "@/components/gallery/RollingGallery";
import { services } from "@/lib/data/services";
import WhyChooseUs from "./(site)/_components/WhyChooseUs";
import CTAButton from "./(site)/_components/CTAButton";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <section className="container py-16">
      {/* Poppins for section headings to align with premium aesthetic */}
      <h2 className="text-2xl md:text-3xl font-poppins font-bold text-white">Services</h2>
        <p className="mt-2 max-w-2xl text-zinc-300">
          Des offres claires, centrées sur l’impact: design soigné, code propre, résultats mesurables.
        </p>
        {/* Display all services in a responsive grid */}
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {services.map((s) => (
            <ServiceCard
              key={s.slug}
              title={s.title}
              description={s.summary}
              href={`/services/${s.slug}`}
            />
          ))}
        </div>
        {/* Fancy bento grid showing highlights */}
        <MagicBento />
        <div className="mt-10">
          <CTAButton
            href="/services"
            className="border border-white/20 bg-transparent text-white/80 hover:bg-white/10 hover:text-white"
          >
            Voir tous les services
          </CTAButton>
        </div>
      </section>
      {/* Why choose us section */}
      <WhyChooseUs />

      <section className="container py-16">
        {/* Apply Poppins to the Réalisations section heading */}
        <h2 className="text-2xl md:text-3xl font-poppins font-bold text-white">Aperçu des réalisations</h2>
        <p className="mt-2 max-w-2xl text-zinc-300">
          Un avant-goût — études de cas détaillées sur demande.
        </p>
        <div className="mt-6">
          <RollingGallery />
        </div>
      </section>
    </main>
  );
}
