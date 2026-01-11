import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const services = [
  {
    title: "Signature Collections",
    description: "Explore our curated range of iconic fragrances.",
    imageId: "service-1"
  },
  {
    title: "Bespoke Creations",
    description: "Design your unique scent with our expert perfumers.",
    imageId: "service-2"
  },
  {
    title: "Limited Editions",
    description: "Discover rare and exclusive seasonal releases.",
    imageId: "service-3"
  }
];

export function Services() {
  return (
    <section id="services" className="bg-card py-20 text-foreground sm:py-24 lg:py-32">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full border border-primary/20 px-3 py-1 text-xs uppercase tracking-[0.3em] text-primary/70">
            Our Offerings
          </span>
          <h2 className="mt-4 font-headline text-3xl font-semibold text-primary sm:text-4xl md:text-5xl">
            Fragrance Experiences Tailored to You
          </h2>
          <p className="mt-4 text-base text-foreground/75 sm:text-lg">
            From timeless classics to bespoke blends, explore services designed to capture your essence and elevate every moment.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => {
            const serviceImage = PlaceHolderImages.find((p) => p.id === service.imageId);
            return (
              <Card
                key={service.title}
                className="group flex h-full flex-col overflow-hidden border border-border/50 bg-background/90 shadow-sm transition-transform duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
              >
                {serviceImage && (
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <Image
                      src={serviceImage.imageUrl}
                      alt={service.title}
                      fill
                      sizes="(min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      data-ai-hint={serviceImage.imageHint}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
                  </div>
                )}
                <CardHeader className="space-y-2 p-6">
                  <CardTitle className="font-headline text-2xl text-primary">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-1 flex-col p-6 pt-0 text-sm text-foreground/75 sm:text-base">
                  <p>{service.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
