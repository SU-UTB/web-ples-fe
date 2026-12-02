import { useEffect, useState } from 'react';
import { Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';

interface GalleryItem {
  id: number;
  src?: string;
  alt: string;
  isPortrait: boolean;
}

const galleryModules = import.meta.glob<string | { src: string; width?: number; height?: number }>(
  '../assets/gallery/*.{webp,jpg,jpeg,png,avif}',
  {
    eager: true,
    import: 'default',
  },
);

const photos: GalleryItem[] = Object.entries(galleryModules)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([, mod], index) => {
    const isObj = typeof mod !== 'string';
    const src = isObj ? mod.src : mod;
    const isPortrait = isObj && mod.width && mod.height ? mod.height > mod.width : false;
    return {
      id: index + 1,
      src,
      alt: `Moment z minulého ročníku plesu ${index + 1}`,
      isPortrait,
    };
  });

const landscapes = photos.filter((p) => !p.isPortrait);
const portraits = photos.filter((p) => p.isPortrait);

type SlideColumn =
  | { type: 'double'; items: [GalleryItem, GalleryItem] }
  | { type: 'single'; item: GalleryItem };

const columns: SlideColumn[] = [];
let l = 0;
let p = 0;

while (l < landscapes.length || p < portraits.length) {
  if (l + 1 < landscapes.length) {
    columns.push({ type: 'double', items: [landscapes[l], landscapes[l + 1]] });
    l += 2;
  } else if (l < landscapes.length) {
    columns.push({ type: 'single', item: landscapes[l] });
    l += 1;
  }

  if (p < portraits.length) {
    columns.push({ type: 'single', item: portraits[p] });
    p += 1;
  }
}

export default function Gallery() {
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  useEffect(() => {
    if (!selected) return;
    const close = (event: KeyboardEvent) => event.key === 'Escape' && setSelected(null);
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [selected]);

  const renderCard = (item: GalleryItem, className: string) => (
    <button
      key={item.id}
      type="button"
      onClick={() => setSelected(item)}
      aria-label={`Otevřít fotografii ${item.id}`}
      className={`group relative overflow-hidden rounded-2xl border border-burgundy/15 bg-pink/35 text-left ${className}`}
    >
      {item.src ? (
        <img
          src={item.src}
          alt={item.alt}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_center,#d8b8c0_0,#b9909b_58%,#682838_100%)] text-4xl text-cream/60 transition duration-500 group-hover:scale-[1.04]">
          {String(item.id).padStart(2, '0')}
        </div>
      )}
    </button>
  );

  return (
    <section id="galerie" className="overflow-hidden bg-cream py-24 text-brown">
      <div className="mx-auto max-w-6xl px-5">
        <header className="text-center">
          <h2 className="font-['Great_Vibes',cursive] text-6xl font-normal leading-none md:text-7xl">Galerie</h2>
        </header>
      </div>

      <div className="mt-14">
        <Swiper
          modules={[Autoplay]}
          slidesPerView="auto"
          spaceBetween={16}
          loop
          speed={6000}
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
            pauseOnMouseEnter: false,
          }}
          allowTouchMove={false}
          className="[&>.swiper-wrapper]:ease-linear!"
        >
          {[...columns, ...columns].map((col, idx) => (
            <SwiperSlide key={idx} className="w-auto!">
              {col.type === 'double' ? (
                <div className="flex w-64 flex-col gap-4 sm:w-72 md:w-80">
                  {renderCard(col.items[0], 'h-[152px] w-full sm:h-[178px] md:h-[200px]')}
                  {renderCard(col.items[1], 'h-[152px] w-full sm:h-[178px] md:h-[200px]')}
                </div>
              ) : (
                <div className="w-52 sm:w-60 md:w-64">
                  {renderCard(col.item, 'h-[320px] w-full sm:h-[372px] md:h-[416px]')}
                </div>
              )}
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-brown p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelected(null)}
        >
          <button
            type="button"
            className="absolute top-4 right-4 text-3xl text-cream sm:top-5 sm:right-5"
            aria-label="Zavřít galerii"
            onClick={() => setSelected(null)}
          >
            ×
          </button>
          {selected.src ? (
            <img
              src={selected.src}
              alt={selected.alt}
              className="max-h-[85vh] w-full max-w-4xl rounded-2xl border border-pink object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          ) : (
            <div
              className="flex aspect-square w-full max-w-3xl items-center justify-center rounded-2xl border border-pink/30 bg-[radial-gradient(circle_at_center,#d8b8c0_0,#b9909b_58%,#682838_100%)] text-8xl text-cream/60"
              onClick={(e) => e.stopPropagation()}
            >
              {String(selected.id).padStart(2, '0')}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
