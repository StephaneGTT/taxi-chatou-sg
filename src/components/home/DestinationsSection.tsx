import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { locations } from '@/data/locations';

/**
 * Trajets mis en avant — liens internes vers des pages qui existent réellement
 * (zones / trajets / services).
 */
const featuredRoutes = [
  {
    title: 'Croissy-sur-Seine',
    description: 'Centre-ville, gare RER A Chatou–Croissy et lieux de rendez-vous, à toute heure.',
    href: '/zones/taxi-croissy-sur-seine',
  },
  {
    title: 'Rueil-Malmaison',
    description: 'RER A, château de Malmaison et accès direct à La Défense, à quelques minutes.',
    href: '/zones/taxi-rueil-malmaison',
  },
  {
    title: 'Paris & La Défense',
    description: 'Déplacements professionnels ou privés ; anticipez un délai suffisant aux heures de pointe pour les transferts vers Paris.',
    href: '/trajets/taxi-chatou-la-defense',
  },
  {
    title: 'Aéroports de Paris',
    description: 'Roissy-CDG, Orly, Le Bourget et Beauvais, à l’horaire adapté à votre vol et vos bagages.',
    href: '/services/transfert-aeroport',
  },
];

export function DestinationsSection() {
  return (
    <section id="destinations" className="scroll-mt-24 bg-sand py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Destinations & zones"
          title="Trajets populaires depuis Chatou"
          description="Au départ de Chatou, nous couvrons tout l’Ouest parisien et l’Île-de-France. Ainsi, nous desservons les gares, les aéroports, Paris et La Défense."
        />

        {/* Trajets mis en avant (avec liens internes) */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featuredRoutes.map((route, index) => (
            <Reveal key={route.title} delay={(index % 4) * 70}>
              <Link
                href={route.href}
                className="group flex h-full flex-col justify-between gap-5 rounded-[var(--radius)] border border-ink-900/10 bg-white p-6 transition-all duration-200 ease-premium hover:-translate-y-0.5 hover:border-champagne hover:shadow-card"
              >
                <div>
                  <h3 className="font-serif text-lg leading-snug text-ink-900">
                    Taxi Chatou&nbsp;– {route.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-800/70">
                    {route.description}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-champagne-dark">
                  Voir le trajet
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden
                  />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>

        {/* Toutes les communes desservies */}
        <div className="mt-16">
          <div className="lg:grid lg:grid-cols-2 lg:items-end lg:gap-x-12">
            <h3 className="max-w-xl font-serif text-xl text-ink-900">
              Taxi à Chatou, Croissy-sur-Seine et Montesson
            </h3>
            <p className="mt-3 max-w-prose text-sm leading-relaxed text-ink-800/70 lg:mt-0">
              Notre service bénéficie d’une autorisation de stationnement dans les communes de Chatou,
              Croissy-sur-Seine et Montesson. Sur réservation préalable, nous assurons aussi la prise
              en charge dans les communes voisines de l’Ouest parisien — Le Vésinet, Rueil-Malmaison,
              Carrières-sur-Seine, Houilles, Nanterre ou Le Pecq — ainsi que les départs vers les
              gares, les aéroports et Paris. Votre commune n’apparaît pas dans la liste ?
              Contactez-nous pour confirmation.
            </p>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {locations.map((location, index) => (
              <Reveal key={location.slug} delay={(index % 3) * 70}>
                <Link
                  href={`/zones/${location.slug}`}
                  className="group flex items-center justify-between gap-4 rounded-[var(--radius)] border border-ink-900/10 bg-white px-5 py-4 transition-all duration-200 ease-premium hover:-translate-y-0.5 hover:border-champagne hover:shadow-card"
                >
                  <span>
                    <span className="block font-serif text-lg text-ink-900">{location.name}</span>
                    {location.postalCode && (
                      <span className="text-xs text-ink-900/45">{location.postalCode}</span>
                    )}
                  </span>
                  <ArrowUpRight
                    className="h-5 w-5 shrink-0 text-ink-900/30 transition-colors group-hover:text-champagne-dark"
                    aria-hidden
                  />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
