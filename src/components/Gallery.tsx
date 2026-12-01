import { useEffect, useState } from 'react';

const images = Array.from({ length: 12 }, (_, index) => ({
  src: '/favicon.svg',
  alt: `Moment z minulého ročníku plesu ${index + 1}`,
}));

export default function Gallery() {
  const [selected, setSelected] = useState<number | null>(null);

  useEffect(() => {
    if (selected === null) return;
    const close = (event: KeyboardEvent) => event.key === 'Escape' && setSelected(null);
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [selected]);

  return (
    <section id="galerie" className="bg-cream px-5 py-24 text-burgundy">
      <div className="mx-auto max-w-6xl">
        <header className="text-center">
          <p className="mb-3 text-xs uppercase tracking-[0.24em] text-wine/70">Vzpomínky z minulých ročníků</p>
          <h2 className="font-serif text-6xl font-normal leading-none">Galerie</h2>
        </header>
        <div className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
          {images.map((image, index) => (
            <button
              key={index}
              type="button"
              className="group aspect-square overflow-hidden border border-burgundy/15 bg-pink/35"
              onClick={() => setSelected(index)}
              aria-label={`Otevřít fotografii ${index + 1}`}
            >
              <div className="flex h-full items-center justify-center bg-[radial-gradient(circle_at_center,_#d8b8c0_0,_#b9909b_58%,_#682838_100%)] text-4xl text-cream/60 transition duration-300 group-hover:scale-[1.03]">
                {String(index + 1).padStart(2, '0')}
              </div>
            </button>
          ))}
        </div>
      </div>

      {selected !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-burgundy/95 p-6"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelected(null)}
        >
          <button
            type="button"
            className="absolute top-5 right-5 text-3xl text-cream"
            aria-label="Zavřít galerii"
            onClick={() => setSelected(null)}
          >×</button>
          <div className="flex aspect-square w-full max-w-3xl items-center justify-center border border-pink/30 bg-[radial-gradient(circle_at_center,_#d8b8c0_0,_#b9909b_58%,_#682838_100%)] text-8xl text-cream/60">
            {String(selected + 1).padStart(2, '0')}
          </div>
        </div>
      )}
    </section>
  );
}
