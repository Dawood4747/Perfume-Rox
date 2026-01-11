
import { Header } from '@/components/landing/header';
import { Footer } from '@/components/landing/footer';
import { CheckoutForm } from './form';

export default function CheckoutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-8 px-4 py-12 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-flex items-center rounded-full border border-primary/20 px-3 py-1 text-xs uppercase tracking-[0.3em] text-primary/70">
            Checkout
          </span>
          <h1 className="mt-4 font-headline text-3xl font-semibold text-primary sm:text-4xl">
            Complete Your Order
          </h1>
          <p className="mt-4 text-sm text-foreground/70 sm:text-base">
            Enter your details below to place your order securely.
          </p>
        </div>
        <CheckoutForm />
      </main>
      <Footer />
    </div>
  );
}
