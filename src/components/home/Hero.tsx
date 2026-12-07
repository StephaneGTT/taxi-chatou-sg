import Image from 'next/image';
import { ArrowRight, CalendarCheck, Car, Star } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { googleBusiness } from '@/data/reviews';

export function Hero() {
  const rating = googleBusiness.rating.toFixed(1).replace('.', ',');

  return (
    <section
      id="accueil"
      className="relative overflow-hidden bg-ink-900 pt-[88px] text-white lg:flex lg:min-h-[calc(100vh-72px)] lg:flex-col lg:justify-center"
    >
      {/* Halo beige unique, ancré derrière le véhicule */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-[-10%] top-[4%] h-[30rem] w-[30rem] rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(216,195,165,0.12), transparent 70%)' }}
      />

      <Container className="relative w-full py-12 lg:py-16">
        <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          {/* Texte */}
          <div>
            <Reveal>
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-champagne" aria-hidden />
                <span className="eyebrow text-champagne">Taxi à Chatou · 24h/24 · 7j/7</span>
              </div>
              <h1
                className="mt-5 text-balance font-serif font-semibold tracking-[-0.02em]"
                style={{ fontSize: 'clamp(2rem, 1.25rem + 2.6vw, 3.4rem)', lineHeight: 1.08 }}
              >
                Votre taxi à Chatou
                <span className="block text-champagne">Confort &amp; sérénité.</span>
              </h1>
              <p className="mt-6 max-w-md text-[0.975rem] leading-relaxed text-cream/75">
                Taxi à Chatou, Croissy-sur-Seine et Montesson pour tous vos trajets, 24h/24 et 7j/7 :
                gares, aéroports, déplacements professionnels ou privés. Un chauffeur ponctuel et
                attentionné, à bord d’un véhicule spacieux et confortable 100 % électrique.
              </p>
            </Reveal>

            {/* Actions */}
            <Reveal delay={110}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <Button
                  href="/#reservation"
                  size="lg"
                  className="group shrink-0 justify-center whitespace-nowrap"
                >
                  <CalendarCheck className="h-4 w-4" aria-hidden strokeWidth={2} />
                  Réserver mon taxi
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 ease-premium group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </Button>
                <Button
                  href="/#vehicule"
                  variant="outline"
                  size="lg"
                  className="shrink-0 justify-center whitespace-nowrap"
                >
                  <Car className="h-4 w-4" aria-hidden strokeWidth={2} />
                  Découvrir le véhicule
                </Button>
              </div>
            </Reveal>

            {/* Ligne de confiance : note Google */}
            <Reveal delay={170}>
              <a
                href="#avis"
                aria-label={`Note ${rating} sur 5, ${googleBusiness.reviewCount} avis Google`}
                className="group mt-7 inline-flex items-center gap-2.5 text-sm text-cream/70 transition-colors hover:text-cream"
              >
                <span className="flex gap-0.5" aria-hidden>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-champagne text-champagne" strokeWidth={0} />
                  ))}
                </span>
                <span className="font-semibold text-cream">{rating}</span>
                <span className="text-cream/35">·</span>
                <span>{googleBusiness.reviewCount} avis Google</span>
              </a>
            </Reveal>
          </div>

          {/* Véhicule encadré */}
          <Reveal delay={90}>
            <div className="relative">
              <div className="relative aspect-[16/9] overflow-hidden rounded-[24px] shadow-[0_50px_100px_-50px_rgba(0,0,0,0.85)] ring-1 ring-white/10">
                <Image
                  src="/images/vehicule/taxi-chatou-skoda-enyaq-exterieur.webp"
                  alt="Taxi 100 % électrique à Chatou"
                  fill
                  priority
                  fetchPriority="high"
                  sizes="(max-width: 1024px) 100vw, 52vw"
                  className="object-cover"
                />
                <div
                  className="absolute inset-0"
                  style={{ background: 'linear-gradient(180deg, transparent 62%, rgba(7,21,44,0.5))' }}
                  aria-hidden
                />
                <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-ink-900/70 px-3.5 py-1.5 text-xs font-medium text-cream backdrop-blur-sm">
                  <Car className="h-3.5 w-3.5 text-champagne" aria-hidden />
                  Véhicule 100 % électrique
                </span>
              </div>

              {/* Chauffeur : avatar rond + nom, flottant sur le visuel */}
              <div className="absolute -bottom-5 left-4 flex items-center gap-2.5 rounded-full border border-white/15 bg-ink-900/85 py-1.5 pl-1.5 pr-4 shadow-[0_18px_40px_-20px_rgba(0,0,0,0.85)] backdrop-blur-sm sm:left-6">
                <span className="relative block h-11 w-11 shrink-0 overflow-hidden rounded-full ring-2 ring-champagne/60">
                  <Image
                    src="/images/chauffeur/stephane-geatti.webp"
                    alt="Stéphane Géatti, chauffeur de taxi à Chatou"
                    fill
                    sizes="44px"
                    className="object-cover"
                  />
                </span>
                <span className="leading-tight">
                  <span className="block text-sm font-semibold text-cream">Stéphane</span>
                  <span className="block text-xs text-cream/60">Votre chauffeur</span>
                </span>
              </div>

              {/* Filet beige signature, discret */}
              <div
                aria-hidden
                className="absolute -right-2.5 -top-2.5 hidden h-16 w-16 rounded-tr-[24px] border-r-2 border-t-2 border-champagne/40 sm:block"
              />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
