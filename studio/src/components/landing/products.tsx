
import Image from 'next/image';
import { CardContainer, CardBody, CardItem } from '@/components/ui/3d-card';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { AddToCartButton } from '../products/add-to-cart-button';
import { listProducts } from '@/lib/products-repo';
import { getProductImageUrl, getProductImageAlt } from '@/lib/image-utils';


const FEATURED_PRODUCTS_COUNT = 4;

export default async function Products() {
  const featuredProducts = await listProducts({ take: FEATURED_PRODUCTS_COUNT });

  return (
    <section id="products" className="bg-background py-20 text-foreground sm:py-24 lg:py-32">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 text-center">
          <span className="inline-flex items-center rounded-full border border-primary/20 px-3 py-1 text-xs uppercase tracking-[0.3em] text-primary/70">
            Featured Collection
          </span>
          <h2 className="font-headline text-3xl font-semibold text-primary sm:text-4xl md:text-5xl">
            Our Signature Scents
          </h2>
          <p className="text-base text-foreground/75 sm:text-lg">
            Indulge in our most-loved fragrances, composed to leave a memorable impression.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {featuredProducts.map((product) => (
            <CardContainer key={product.id} className="inter-var">
              <CardBody className="group/card relative h-auto w-auto rounded-xl border border-border/50 bg-card/90 p-6 sm:w-[100%] transition-all hover:shadow-2xl hover:shadow-primary/20 dark:hover:shadow-emerald-500/[0.1]">
                <CardItem translateZ="50" className="w-full mt-2">
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl">
                    <Image
                      src={getProductImageUrl(product)}
                      alt={getProductImageAlt(product)}
                      fill
                      sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover group-hover/card:shadow-xl"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent" />
                  </div>
                </CardItem>
                <div className="mt-6 flex flex-col gap-2">
                  <CardItem
                    translateZ="60"
                    className="font-headline text-xl font-bold text-primary sm:text-2xl"
                  >
                    {product.name}
                  </CardItem>
                  <CardItem
                    as="p"
                    translateZ="40"
                    className="text-sm text-foreground/60 sm:text-base line-clamp-2"
                  >
                    {product.description}
                  </CardItem>
                </div>

                <div className="mt-8 flex items-center justify-between">
                  <CardItem
                    translateZ={20}
                    as="div"
                    className="flex flex-col"
                  >
                    <span className="text-[10px] uppercase tracking-wider text-primary/70">Price</span>
                    <span className="text-lg font-semibold text-primary sm:text-xl">${product.price.toFixed(2)}</span>
                  </CardItem>
                  <CardItem translateZ={30} as="div">
                    <AddToCartButton product={product} />
                  </CardItem>
                </div>
              </CardBody>
            </CardContainer>
          ))}
        </div>

        <div className="flex justify-center">
          <Button asChild size="lg" variant="outline" className="flex items-center gap-2 border-primary text-primary hover:bg-primary/10">
            <Link href="/products">
              View All Products
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
