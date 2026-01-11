
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/hooks/use-cart';
import { getProductImageUrl, getProductImageAlt } from '@/lib/image-utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Header } from '@/components/landing/header';
import { Footer } from '@/components/landing/footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Minus, Plus, Trash2, ShoppingCart } from 'lucide-react';

export default function CartPage() {
  const { cartItems, updateQuantity, removeFromCart, cartTotal, cartCount, clearCart } = useCart();

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-10 px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <span className="inline-flex items-center rounded-full border border-primary/20 px-3 py-1 text-xs uppercase tracking-[0.3em] text-primary/70">
              Cart
            </span>
            <h1 className="font-headline text-3xl font-semibold text-primary sm:text-4xl">
              Your Shopping Cart
            </h1>
            <p className="text-sm text-foreground/70 sm:text-base">
              Review your selected fragrances and adjust quantities before checkout.
            </p>
          </div>
          {cartItems.length > 0 && (
            <Button variant="outline" onClick={clearCart} className="w-full sm:w-auto">
              Clear Cart
            </Button>
          )}
        </div>

        {cartItems.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center rounded-2xl border border-dashed border-primary/30 bg-card/60 py-20 text-center">
            <ShoppingCart className="mx-auto h-24 w-24 text-muted-foreground" />
            <p className="mt-4 text-xl text-foreground/80">Your cart is empty.</p>
            <Button asChild className="mt-6 bg-primary text-primary-foreground hover:bg-primary/90">
              <Link href="/#products">Continue Shopping</Link>
            </Button>
          </div>
        ) : (
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
            <div className="flex flex-col gap-4">
              {cartItems.map((item) => {
                return (
                  <Card key={item.id} className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
                    <div className="relative h-32 w-full overflow-hidden rounded-md sm:h-28 sm:w-28">
                      <Image
                        src={getProductImageUrl(item)}
                        alt={getProductImageAlt(item)}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-1 flex-col gap-2">
                      <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                          <h2 className="font-headline text-lg text-primary sm:text-xl">{item.name}</h2>
                          <p className="text-sm text-foreground/70 sm:text-base">{item.description}</p>
                        </div>
                        <p className="text-base font-semibold text-primary sm:text-lg">${item.price.toFixed(2)}</p>
                      </div>
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div className="inline-flex items-center gap-2 rounded-lg border border-border bg-background/80 px-2 py-1">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            aria-label={`Decrease quantity for ${item.name}`}
                          >
                          <Minus className="h-4 w-4" />
                          </Button>
                          <Input
                            type="number"
                            value={item.quantity}
                            onChange={(e) => updateQuantity(item.id, parseInt(e.target.value) || 1)}
                            className="h-8 w-12 border-none bg-transparent text-center text-sm focus-visible:ring-0"
                            min={1}
                            aria-label={`Quantity for ${item.name}`}
                          />
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            aria-label={`Increase quantity for ${item.name}`}
                          >
                          <Plus className="h-4 w-4" />
                        </Button>
                        </div>
                        <div className="flex items-center justify-between gap-4 sm:justify-end">
                          <p className="text-base font-semibold text-primary sm:text-lg">
                            ${(item.price * item.quantity).toFixed(2)}
                          </p>
                          <Button variant="ghost" size="icon" onClick={() => removeFromCart(item.id)} aria-label={`Remove ${item.name} from cart`}>
                            <Trash2 className="h-5 w-5 text-destructive" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
            <div>
              <Card className="sticky top-24 border border-border/60 bg-card/90 shadow-sm">
                <CardHeader>
                  <CardTitle className="font-headline text-2xl text-primary">Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-sm text-foreground/75 sm:text-base">
                  <div className="flex items-center justify-between">
                    <span>Subtotal ({cartCount} {cartCount === 1 ? 'item' : 'items'})</span>
                    <span>${cartTotal.toFixed(2)}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Shipping</span>
                    <span className="text-primary/70">Complimentary</span>
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between text-lg font-semibold">
                    <span>Total Due</span>
                    <span>${cartTotal.toFixed(2)}</span>
                  </div>
                  <Button asChild size="lg" className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                    <Link href="/checkout">Proceed to Checkout</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
