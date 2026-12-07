import { Plane, Briefcase, CalendarClock, Sparkles } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { BookingForm } from '@/components/booking/BookingForm';

const types = [
  { icon: Plane, label: 'Transferts aéroports' },
  { icon: Briefcase, label: 'Déplacements professionnels' },
  { icon: CalendarClock, label: 'Mise à disposition' },
  { icon: Sparkles, label: 'Trajets privés' },
];

export function BookingSection({
  city = 'Chatou',
  department = '78',
}: {
  city?: string;
  department?: string;
}) {
  // Communes où le service dispose d'une autorisation de stationnement (taxi officiel).
  // Ailleurs, la prise en charge se fait uniquement sur réservation préalable.
  const authorizedCities = ['Chatou', 'Croissy-sur-Seine', 'Montesson'];
  const isAuthorized = authorizedCities.includes(city);

  let description: string;
  if (city === 'Chatou') {
    description =
      'Réserver un taxi à Chatou (78) ne prend que quelques minutes. Réservez à l’avance, pour des courses de jour comme de nuit, 24h/24 et 7j/7. Sur réservation, nous venons vous chercher à l’adresse de votre choix, que ce soit votre domicile, votre bureau, un hôtel, une clinique, un aéroport (Roissy, Orly, Le Bourget, Beauvais) ou une gare parisienne (Montparnasse, Gare de Lyon, Gare du Nord, Gare de l’Est). Notre service dispose d’une autorisation de stationnement sur les communes de Chatou, Croissy-sur-Seine et Montesson. La prise en charge sur d’autres communes de l’Ouest parisien est possible sur réservation préalable.';
  } else if (isAuthorized) {
    description = `Réserver un taxi à ${city} (${department}) ne prend que quelques minutes. Réservez à l’avance, pour des courses de jour comme de nuit, 24h/24 et 7j/7. Notre service dispose d’une autorisation de stationnement sur les communes de Chatou, Croissy-sur-Seine et Montesson : à ${city}, nous venons vous chercher à l’adresse de votre choix, que ce soit votre domicile, votre bureau, un hôtel, une clinique, un aéroport (Roissy, Orly, Le Bourget, Beauvais) ou une gare parisienne (Montparnasse, Gare de Lyon, Gare du Nord, Gare de l’Est).`;
  } else {
    description = `Réserver un taxi pour un trajet au départ de ${city} (${department}) ne prend que quelques minutes. Taxi basé à Chatou, notre service dispose d’une autorisation de stationnement sur les communes de Chatou, Croissy-sur-Seine et Montesson. La prise en charge à ${city} est possible sur réservation préalable : nous venons vous chercher à l’adresse de votre choix, que ce soit votre domicile, votre bureau, un hôtel, une clinique, un aéroport ou une gare. Réservez à l’avance pour garantir la disponibilité.`;
  }

  return (
    <section className="bg-sand py-20 sm:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div className="lg:sticky lg:top-28 [&_p]:hyphens-auto [&_p]:text-justify">
            <SectionHeading
              eyebrow="Réservation"
              title={`Réserver un taxi à ${city} (${department})`}
              description={description}
              stacked
            />
            <p className="mt-5 max-w-prose text-base leading-relaxed text-ink-800/70">
              Pour connaître le tarif estimé d’un trajet ou obtenir un devis, contactez-nous : nous
              vous communiquons une fourchette indicative. Pensez à réserver à l’avance pour garantir
              la disponibilité de votre chauffeur. Une confirmation vous est ensuite envoyée par
              e-mail avant le départ.
            </p>
            <ul className="mt-8 grid grid-cols-2 gap-4">
              {types.map(({ icon: TypeIcon, label }) => (
                <li key={label} className="flex items-center gap-3 text-sm text-ink-800/80">
                  <TypeIcon className="h-5 w-5 shrink-0 text-champagne-dark" aria-hidden strokeWidth={1.5} />
                  {label}
                </li>
              ))}
            </ul>
          </div>
          <div id="reservation" className="scroll-mt-28">
            <BookingForm />
          </div>
        </div>
      </Container>
    </section>
  );
}
