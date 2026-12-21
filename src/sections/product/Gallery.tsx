import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import Icon from '@/components/ui/Icon';
import ResponsiveImg from '@/components/ui/ResponsiveImg';
import { fr } from '@/content/fr';
import type { Product } from '@/data/products';
import type { ResponsiveImage } from '@/types/content';

interface LightboxProps {
  images: ResponsiveImage[];
  index: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

function Lightbox({ images, index, onClose, onNavigate }: LightboxProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const image = images[index];
  const total = images.length;

  useEffect(() => {
    closeRef.current?.focus();
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      else if (event.key === 'ArrowRight') onNavigate((index + 1) % total);
      else if (event.key === 'ArrowLeft') onNavigate((index - 1 + total) % total);
      else if (event.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>('button');
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [index, total, onClose, onNavigate]);

  if (!image) return null;

  return (
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={fr.product.galleryLabel}
      className="fixed inset-0 z-[65] flex items-center justify-center bg-ink-900/90 p-4 backdrop-blur-sm md:p-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label={fr.product.galleryClose}
        className="absolute right-4 top-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
      >
        <Icon name="x" size={24} />
      </button>
      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          onNavigate((index - 1 + total) % total);
        }}
        aria-label={fr.product.galleryPrev}
        className="absolute left-3 top-1/2 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 md:left-6"
      >
        <Icon name="chevron-left" size={26} />
      </button>
      <AnimatePresence mode="wait">
        <motion.figure
          key={image.src}
          className="max-h-full max-w-5xl"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.3 }}
          onClick={(event) => event.stopPropagation()}
        >
          <img
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            className="max-h-[78vh] w-auto rounded-card object-contain shadow-card-hover"
          />
          <figcaption className="mt-4 text-center text-sm text-sand-100">
            {image.alt} · {index + 1} / {total}
          </figcaption>
        </motion.figure>
      </AnimatePresence>
      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          onNavigate((index + 1) % total);
        }}
        aria-label={fr.product.galleryNext}
        className="absolute right-3 top-1/2 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 md:right-6"
      >
        <Icon name="chevron-right" size={26} />
      </button>
    </motion.div>
  );
}

export default function Gallery({ product }: { product: Product }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const triggers = useRef<(HTMLButtonElement | null)[]>([]);

  const close = () => {
    const last = openIndex;
    setOpenIndex(null);
    if (last !== null) window.requestAnimationFrame(() => triggers.current[last]?.focus());
  };

  return (
    <section aria-labelledby="galerie-titre" className="section bg-white">
      <div className="container-content">
        <h2 id="galerie-titre" className="text-h2">
          {fr.product.galleryHeading}
        </h2>
        <ul className="mt-10 columns-1 gap-5 sm:columns-2 lg:columns-3">
          {product.gallery.map((image, index) => (
            <motion.li
              key={image.src}
              className="mb-5 break-inside-avoid"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
            >
              <button
                ref={(el) => {
                  triggers.current[index] = el;
                }}
                type="button"
                onClick={() => setOpenIndex(index)}
                className="group relative block w-full overflow-hidden rounded-card"
                aria-label={`${fr.product.galleryOpen} : ${image.alt}`}
              >
                <ResponsiveImg
                  image={image}
                  sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
                  className="h-auto w-full transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-ocean-900/0 transition-colors duration-300 group-hover:bg-ocean-900/40">
                  <span className="inline-flex h-12 w-12 scale-75 items-center justify-center rounded-full bg-white text-ocean-900 opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
                    <Icon name="expand" size={20} />
                  </span>
                </span>
              </button>
            </motion.li>
          ))}
        </ul>
      </div>
      <AnimatePresence>
        {openIndex !== null ? (
          <Lightbox images={product.gallery} index={openIndex} onClose={close} onNavigate={setOpenIndex} />
        ) : null}
      </AnimatePresence>
    </section>
  );
}
