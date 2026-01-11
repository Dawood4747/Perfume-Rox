import { ParallaxScroll } from '@/components/ui/parallax-scroll';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Vision() {
  // Filter out product images to have a mix of lifestyle/brand images for the vision board
  const visionImages = PlaceHolderImages
    .filter(img => !img.id.startsWith('product'))
    .map(img => img.imageUrl);

  // If we don't have enough lifestyle images, fill with some product ones to make the grid look good
  const allImages = [...visionImages, ...PlaceHolderImages.filter(img => img.id.startsWith('product')).map(img => img.imageUrl)];

  return (
    <section id="vision" className="bg-background py-20 text-foreground sm:py-24 lg:py-32 overflow-hidden">
      <div className="mx-auto w-full max-w-4xl px-4 text-center sm:px-6 lg:px-8 mb-16">
        <span className="inline-flex items-center rounded-full border border-primary/20 px-3 py-1 text-xs uppercase tracking-[0.3em] text-primary/70">
          Our Vision
        </span>
        <h2 className="mt-4 font-headline text-3xl font-semibold text-primary sm:text-4xl md:text-5xl">
          Redefining Luxury Through Scent
        </h2>
        <p className="mt-6 text-base leading-relaxed text-foreground/80 sm:text-lg md:text-xl">
          We aspire to lead global perfumery with innovation, craftsmanship, and sustainable practices. Every fragrance we create honors individuality, inviting you to wear your story with confidence.
        </p>
      </div>

      <div className="w-full">
        <ParallaxScroll images={allImages} className="h-[60rem]" />
      </div>
    </section>
  );
}
