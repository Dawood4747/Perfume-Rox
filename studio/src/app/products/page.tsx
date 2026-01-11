
import { listProducts } from '@/lib/products-repo';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import { getProductImageUrl, getProductImageAlt } from '@/lib/image-utils';
import { Header } from '@/components/landing/header';
import { Footer } from '@/components/landing/footer';
import { AddToCartButton } from '@/components/products/add-to-cart-button';
import Search from '@/components/products/search';
import Pagination from '@/components/products/pagination';
import { Suspense } from 'react';

const ITEMS_PER_PAGE = 8;

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{
    query?: string;
    page?: string;
  }>;
}) {
  const params = await searchParams;
  const query = params?.query || '';
  const currentPage = Number(params?.page) || 1;
  const skip = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedProducts = await listProducts({ query, skip, take: ITEMS_PER_PAGE });
  // Without a count query yet, approximate total pages by next-page existence
  const hasNextPage = (await listProducts({ query, skip: skip + ITEMS_PER_PAGE, take: 1 })).length > 0;
  const totalPages = hasNextPage ? currentPage + 1 : currentPage;

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-10 px-4 py-12 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-flex items-center rounded-full border border-primary/20 px-3 py-1 text-xs uppercase tracking-[0.3em] text-primary/70">
            Shop
          </span>
          <h1 className="mt-4 font-headline text-3xl font-semibold text-primary sm:text-4xl md:text-5xl">
            Discover Your Signature Scent
          </h1>
          <p className="mt-4 text-base text-foreground/75 sm:text-lg">
            Explore our full range of exquisite fragrances. Use the search to find your perfect scent.
          </p>
        </div>

        <div className="mx-auto w-full max-w-md">
          <Suspense fallback={<div className="text-center text-sm text-muted-foreground">Loading search...</div>}>
            <Search placeholder="Search for a fragrance..." />
          </Suspense>
        </div>

        {paginatedProducts.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {paginatedProducts.map((product) => (
              <Card
                key={product.id}
                className="group flex h-full flex-col overflow-hidden border border-border/50 bg-card/90 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden">
                  <Image
                    src={getProductImageUrl(product)}
                    alt={getProductImageAlt(product)}
                    fill
                    sizes="(min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent" />
                </div>
                <CardHeader className="space-y-2 p-5">
                  <CardTitle className="font-headline text-xl text-primary sm:text-2xl">
                    {product.name}
                  </CardTitle>
                  <p className="text-sm text-foreground/60 sm:text-base">
                    {product.description}
                  </p>
                </CardHeader>
                <CardContent className="mt-auto flex flex-col gap-4 p-5 pt-0">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs uppercase tracking-[0.3em] text-primary/70 sm:text-sm">Price</span>
                    <p className="text-lg font-semibold text-primary sm:text-xl">
                      ${product.price.toFixed(2)}
                    </p>
                  </div>
                  <AddToCartButton product={product} />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="flex flex-1 items-center justify-center rounded-2xl border border-dashed border-primary/30 bg-card/60 py-16 text-center">
            <p className="text-xl text-foreground/80">No products found for your search.</p>
          </div>
        )}

        <div className="flex justify-center">
          <Suspense fallback={<div className="text-sm text-muted-foreground">Loading pagination...</div>}>
            <Pagination totalPages={totalPages} />
          </Suspense>
        </div>
      </main>
      <Footer />
    </div>
  );
}
