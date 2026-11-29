import Image from 'next/image';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';

export function AboutSection() {
  return (
    <section className="bg-cream py-20 sm:py-24">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow text-champagne-dark">À propos</p>
            <h2 className="mt-4 text-h2 text-ink-900">
              Un service de confiance à Chatou et ses environs
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-ink-800/75">
              <p>
                Pour vos transferts aéroports et gares comme pour vos déplacements privés et
                professionnels, Stéphane soigne la qualité de l’accueil, l’attention aux détails et
                la simplicité de réservation.
              </p>
              <p>
                Nous partons de Chatou, Croissy-sur-Seine, Le Vésinet, Rueil-Malmaison et des
                communes voisines, vers Paris et les aéroports d’Île-de-France.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/a-propos" variant="dark">
                En savoir plus
              </Button>
              <Button href="/#reservation" variant="ghost">
                Organiser mon trajet →
              </Button>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="relative aspect-video overflow-hidden rounded-[var(--radius-lg)] shadow-card">
              <Image
                src="/images/vehicule/taxi-chatou-skoda-enyaq-exterieur.webp"
                alt="Taxi à Chatou : Škoda Enyaq Coupé RS noire 100 % électrique"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
