'use client';

import { useCallback, useEffect, useRef, useState, type TouchEvent as ReactTouchEvent } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, X, ZoomIn, Leaf } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';

/** Galerie du véhicule : photos réelles du taxi (Škoda Enyaq Coupé RS électrique). */
type VehicleView = { label: string; src: string; alt: string };

const gallery: VehicleView[] = [
  {
    label: 'Extérieur',
    src: '/images/vehicule/taxi-chatou-skoda-enyaq-exterieur.webp',
    alt: 'Taxi Škoda Enyaq Coupé RS noir 100 % électrique à Chatou, vue avant trois-quarts',
  },
  {
    label: 'Avant',
    src: '/images/vehicule/taxi-chatou-skoda-enyaq-avant.webp',
    alt: 'Face avant du taxi Škoda Enyaq Coupé RS électrique à Chatou',
  },
  {
    label: 'Profil',
    src: '/images/vehicule/taxi-chatou-skoda-enyaq-profil.webp',
    alt: 'Profil du taxi Škoda Enyaq Coupé RS électrique noir à Chatou',
  },
  {
    label: 'Arrière',
    src: '/images/vehicule/taxi-chatou-skoda-enyaq-arriere.webp',
    alt: 'Vue arrière du taxi Škoda Enyaq Coupé RS électrique à Chatou',
  },
  {
    label: 'Places arrière',
    src: '/images/vehicule/taxi-chatou-skoda-enyaq-places-arriere.webp',
    alt: 'Places arrière spacieuses en cuir du taxi Škoda Enyaq Coupé RS à Chatou',
  },
  {
    label: 'Trois-quarts avant',
    src: '/images/vehicule/taxi-chatou-skoda-enyaq-avant-parc.webp',
    alt: 'Taxi Škoda Enyaq Coupé RS électrique noir à Chatou, trois-quarts avant',
  },
  {
    label: 'Trois-quarts arrière',
    src: '/images/vehicule/taxi-chatou-skoda-enyaq-arriere-rue.webp',
    alt: 'Taxi Škoda Enyaq Coupé RS électrique noir à Chatou, trois-quarts arrière',
  },
];

const featured = gallery[0];
const thumbnails = gallery.slice(1);

export function VehicleShowcase() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const current = openIndex !== null ? gallery[openIndex] : null;

  const close = useCallback(() => setOpenIndex(null), []);
  const prev = useCallback(
    () => setOpenIndex((i) => (i === null ? i : (i - 1 + gallery.length) % gallery.length)),
    [],
  );
  const next = useCallback(
    () => setOpenIndex((i) => (i === null ? i : (i + 1) % gallery.length)),
    [],
  );

  // Navigation tactile (swipe) entre les photos en plein écran.
  const touchStartX = useRef<number | null>(null);
  // Mémorise qu'un balayage vient d'avoir lieu, pour que le clic synthétique
  // généré par le geste ne déclenche pas la fermeture (clic sur le fond).
  const justSwiped = useRef(false);
  const onTouchStart = useCallback((e: ReactTouchEvent) => {
    const t = e.touches[0];
    touchStartX.current = t ? t.clientX : null;
    justSwiped.current = false;
  }, []);
  const onTouchEnd = useCallback(
    (e: ReactTouchEvent) => {
      const start = touchStartX.current;
      touchStartX.current = null;
      const t = e.changedTouches[0];
      if (start === null || !t) return;
      const dx = t.clientX - start;
      if (Math.abs(dx) < 40) return; // simple tap, pas un balayage
      justSwiped.current = true;
      if (dx < 0) next();
      else prev();
    },
    [next, prev],
  );
  // Fermeture au clic sur le fond, sauf juste après un balayage.
  const onBackdropClick = useCallback(() => {
    if (justSwiped.current) {
      justSwiped.current = false;
      return;
    }
    close();
  }, [close]);

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [openIndex, close, prev, next]);

  return (
    <section id="vehicule" className="scroll-mt-24 bg-cream py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Le véhicule"
          title="Un Škoda Enyaq Coupé RS 100 % électrique"
          description="Un véhicule récent et spacieux, à l’intérieur cuir soigné, pour voyager au calme : conduite silencieuse, zéro émission à l’usage et coffre généreux pour vos bagages et transferts aéroport."
        />

        {/* Visuel principal */}
        {featured && (
          <Reveal>
            <figure className="mt-12">
              <button
                type="button"
                onClick={() => setOpenIndex(0)}
                className="group relative block aspect-[16/9] w-full overflow-hidden rounded-[var(--radius-lg)] border border-ink-900/8 shadow-card"
                aria-label="Agrandir le visuel du véhicule"
              >
                <Image
                  src={featured.src}
                  alt={featured.alt}
                  fill
                  priority={false}
                  sizes="(max-width: 1024px) 100vw, 1100px"
                  className="object-cover transition-transform duration-700 ease-premium group-hover:scale-[1.03]"
                />
                <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-champagne px-3 py-1.5 text-xs font-semibold text-ink-900">
                  <Leaf className="h-3.5 w-3.5" aria-hidden strokeWidth={2} />
                  100 % électrique
                </span>
                <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-ink-900/80 px-3 py-1.5 text-xs font-medium text-cream backdrop-blur-sm">
                  <ZoomIn className="h-3.5 w-3.5 text-champagne" aria-hidden strokeWidth={2} />
                  Agrandir
                </span>
              </button>
            </figure>
          </Reveal>
        )}

        {/* Miniatures */}
        <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-6">
          {thumbnails.map((view, i) => (
            <Reveal key={view.src} delay={(i % 6) * 60}>
              <button
                type="button"
                onClick={() => setOpenIndex(i + 1)}
                className="group relative block aspect-[4/3] w-full overflow-hidden rounded-[var(--radius)] border border-ink-900/8 shadow-sm"
                aria-label={`Agrandir : ${view.label}`}
              >
                <Image
                  src={view.src}
                  alt={view.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 180px"
                  className="object-cover transition-transform duration-500 ease-premium group-hover:scale-105"
                />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-900/80 to-transparent px-2.5 pb-2 pt-6 text-left text-[0.7rem] font-medium leading-tight text-cream">
                  {view.label}
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </Container>

      {/* Visionneuse plein écran */}
      {current && (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center bg-ink-900/95 p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Visuel du véhicule en plein écran"
          onClick={onBackdropClick}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <button
            type="button"
            onClick={close}
            aria-label="Fermer"
            className="absolute right-4 top-4 z-10 inline-grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-ink-900/40 text-cream backdrop-blur-sm transition-colors hover:bg-white/10"
          >
            <X className="h-5 w-5" aria-hidden />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            aria-label="Visuel précédent"
            className="absolute left-4 top-1/2 z-10 inline-grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-ink-900/40 text-cream backdrop-blur-sm transition-colors hover:bg-white/10"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            aria-label="Visuel suivant"
            className="absolute right-4 top-1/2 z-10 inline-grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-ink-900/40 text-cream backdrop-blur-sm transition-colors hover:bg-white/10"
          >
            <ChevronRight className="h-5 w-5" aria-hidden />
          </button>

          <figure
            className="relative max-h-[85vh] w-full max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-lg)]">
              <Image src={current.src} alt={current.alt} fill sizes="100vw" className="object-contain" />
            </div>
            <figcaption className="mt-3 text-center text-sm text-cream/80">
              {current.label} · Škoda Enyaq Coupé RS 100 % électrique
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}
