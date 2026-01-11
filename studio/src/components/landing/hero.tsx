'use client';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Link from 'next/link';
import { motion } from 'framer-motion';

export function Hero() {
  const heroImage = PlaceHolderImages.find((p) => p.id === 'hero-bg');

  return (
    <section className="relative flex w-full items-center justify-center overflow-hidden bg-black text-white">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover object-center"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-black/60" />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center px-4 py-24 text-center sm:px-6 md:py-28 lg:px-8">
        <div className="flex flex-col gap-6 sm:gap-8">
          <div className="space-y-4">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-flex items-center justify-center rounded-full border border-white/40 px-3 py-1 text-xs uppercase tracking-[0.3em] text-white/70 sm:text-[0.75rem]"
            >
              Signature Scents Crafted for You
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="font-headline text-3xl font-semibold leading-tight tracking-tight text-primary sm:text-4xl md:text-5xl lg:text-6xl"
            >
              Perfume Rox: Embrace Your Essence
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mx-auto max-w-3xl text-sm text-white/80 sm:text-base md:text-lg"
            >
              Discover exquisite fragrances handpicked for every occasion. Elevate your presence with scents that tell your story.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex w-full flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4"
          >
            <Button
              asChild
              size="lg"
              className="w-full max-w-xs bg-primary text-base text-primary-foreground hover:bg-primary/90 sm:w-auto sm:text-lg"
            >
              <Link href="#products">Shop the Collection</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="w-full max-w-xs border-white text-base text-white hover:bg-white/10 sm:w-auto sm:text-lg"
            >
              <Link href="#services">Explore Experiences</Link>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
