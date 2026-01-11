import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function About() {
  const aboutImage = PlaceHolderImages.find((p) => p.id === 'about-us');

  return (
    <section id="about" className="bg-background py-20 text-foreground sm:py-24 lg:py-32">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-4 sm:px-6 lg:flex-row lg:items-center lg:gap-16 lg:px-8">
        <div className="w-full overflow-hidden rounded-2xl shadow-xl lg:flex-1">
            {aboutImage && (
              <Image
                src={aboutImage.imageUrl}
                alt={aboutImage.description}
                width={800}
                height={600}
              className="h-full w-full object-cover"
                data-ai-hint={aboutImage.imageHint}
              />
            )}
          </div>
        <div className="flex w-full flex-col gap-6 text-left lg:flex-1">
          <div className="space-y-4">
            <span className="inline-flex items-center rounded-full border border-primary/20 px-3 py-1 text-xs uppercase tracking-[0.3em] text-primary/70">
              Our Story
            </span>
            <h2 className="font-headline text-3xl font-semibold leading-tight text-primary sm:text-4xl lg:text-5xl">
              Crafting Olfactory Masterpieces
            </h2>
          </div>
          <p className="text-base leading-relaxed text-foreground/80 sm:text-lg">
            At Perfume Rox, we believe fragrance is an art form. Our journey began with a passion for creating distinctive, lasting scents using premium ingredients sourced responsibly around the world. Each perfume is blended by master perfumers to evoke emotion and leave a signature impression.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-border/60 bg-background/80 p-5">
              <h3 className="font-headline text-lg text-primary">Ethically Sourced</h3>
              <p className="mt-2 text-sm text-foreground/70">
                We partner with sustainable farms and artisans to ensure every ingredient respects both people and planet.
              </p>
            </div>
            <div className="rounded-xl border border-border/60 bg-background/80 p-5">
              <h3 className="font-headline text-lg text-primary">Crafted With Care</h3>
              <p className="mt-2 text-sm text-foreground/70">
                Each fragrance is composed in small batches, allowing us to refine every note and ensure exceptional quality.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
