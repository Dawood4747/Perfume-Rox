
'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Droplets, Menu, ShoppingBag, ShoppingCart, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/hooks/use-cart';
import { useMobile } from '@/hooks/use-mobile';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';

const NAV_LINKS = [
  { href: '/#about', label: 'About' },
  { href: '/#services', label: 'Services' },
  { href: '/products', label: 'Collection' },
  { href: '/#recommender', label: 'AI Finder' },
  { href: '/#contact', label: 'Contact' },
];

export function Header() {
  const { cartCount } = useCart();
  const isMobile = useMobile();
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <Droplets className="h-6 w-6 text-primary" />
          <span className="font-headline text-lg font-semibold text-primary sm:text-xl">Perfume Rox</span>
        </Link>

        {isMobile ? (
          <div className="flex items-center gap-2">
            <Button asChild variant="ghost" size="icon" aria-label="Open cart">
              <Link href="/cart" className="relative">
                <ShoppingCart className="h-5 w-5 text-primary" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-accent-foreground">
                    {cartCount}
                  </span>
                )}
              </Link>
            </Button>
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Open navigation">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="max-w-xs">
                <SheetHeader className="sr-only">
                  <SheetTitle>Site navigation</SheetTitle>
                </SheetHeader>
                <div className="flex h-full flex-col">
                  <div className="border-b border-border/60 pb-4">
                    <Link href="/" className="text-lg font-semibold">Perfume Rox</Link>
                  </div>
                  <nav className="flex flex-1 flex-col gap-4 py-6">
                    {NAV_LINKS.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className={cn(
                          "text-base font-medium transition-colors hover:text-foreground",
                          pathname === link.href ? "text-foreground font-semibold" : "text-muted-foreground"
                        )}
                      >
                        {link.label}
                      </Link>
                    ))}
                    <Button asChild className="mt-2">
                      <Link href="/products">Explore Collection</Link>
                    </Button>
                  </nav>
                  <div className="flex items-center justify-between gap-2 border-t border-border/60 pt-4">
                    <Link href="/login" className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                      <User className="h-4 w-4" /> Log in
                    </Link>
                    <Button asChild variant="outline" size="sm">
                      <Link href="/cart" className="flex items-center gap-2">
                        <ShoppingBag className="h-4 w-4" /> Cart
                      </Link>
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        ) : (
          <div className="flex flex-1 items-center justify-end gap-8">
            <nav className="hidden items-center gap-6 text-sm font-medium lg:flex">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "transition-colors hover:text-foreground",
                    pathname === link.href ? "text-foreground font-semibold" : "text-muted-foreground"
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <div className="flex items-center gap-3">
              <Link href="/login" className="hidden text-sm text-muted-foreground transition-colors hover:text-foreground sm:inline-flex">
                Log in
              </Link>
              <Button asChild variant="secondary" className="hidden sm:inline-flex">
                <Link href="/products">Explore Collection</Link>
              </Button>
              <Button asChild variant="ghost" size="icon" aria-label="Open cart">
                <Link href="/cart" className="relative">
                  <ShoppingCart className="h-5 w-5 text-primary" />
                  {cartCount > 0 && (
                    <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-accent-foreground">
                      {cartCount}
                    </span>
                  )}
                </Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
