"use client"
import { Card, CardContent } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const testimonials = [
  {
    quote: "Perfume Rox has truly captured my essence. The scent is exquisite and always draws compliments.",
    name: "A. Customer",
    avatarId: "testimonial-1",
    bgColor: "bg-accent"
  },
  {
    quote: "The quality and longevity of these perfumes are unmatched. A genuine luxury experience.",
    name: "B. Enthusiast",
    avatarId: "testimonial-2",
    bgColor: "bg-background"
  },
  {
    quote: "Finally, a fragrance that feels uniquely mine. Highly recommend their bespoke service!",
    name: "C. Connoisseur",
    avatarId: "testimonial-3",
    bgColor: "bg-accent"
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="bg-card py-20 text-foreground sm:py-24 lg:py-32">
      <div className="mx-auto flex w-full max-w-6xl flex-col px-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 text-center">
          <span className="inline-flex items-center rounded-full border border-primary/20 px-3 py-1 text-xs uppercase tracking-[0.3em] text-primary/70">
            Testimonials
          </span>
          <h2 className="font-headline text-3xl font-semibold text-primary sm:text-4xl md:text-5xl">
            Words of Adoration
          </h2>
          <p className="text-base text-foreground/75 sm:text-lg">
            Hear what our cherished clients have to say about their Perfume Rox experience.
          </p>
        </div>

        <Carousel
          opts={{
            align: 'start',
          }}
          className="mt-10 w-full"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => {
              const avatarImage = PlaceHolderImages.find((p) => p.id === testimonial.avatarId);
              return (
                <CarouselItem key={index} className="md:basis-1/2 xl:basis-1/3">
                  <div className="h-full p-2">
                    <Card className="flex h-full flex-col justify-between border border-border/50 bg-background/95 shadow-sm transition-shadow duration-300 hover:shadow-lg">
                      <CardContent className="flex flex-1 flex-col gap-6 p-6">
                        <p className="text-left text-sm italic leading-relaxed text-foreground/80 sm:text-base">
                          “{testimonial.quote}”
                        </p>
                        <div className="mt-auto flex items-center gap-4">
                          {avatarImage && (
                            <Avatar className="h-12 w-12 border border-border/40">
                              <AvatarImage src={avatarImage.imageUrl} alt={testimonial.name} data-ai-hint={avatarImage.imageHint} />
                              <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                          )}
                          <div className="flex flex-col">
                            <p className="font-headline text-sm font-semibold text-primary sm:text-base">
                              {testimonial.name}
                            </p>
                            <span className="text-xs uppercase tracking-[0.3em] text-primary/60 sm:text-[0.7rem]">
                              Perfume Enthusiast
                            </span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              );
            })}
          </CarouselContent>
          <CarouselPrevious className="-left-4 text-primary sm:-left-6" />
          <CarouselNext className="-right-4 text-primary sm:-right-6" />
        </Carousel>
      </div>
    </section>
  );
}
