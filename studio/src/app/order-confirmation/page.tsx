
'use client';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { useCart } from '@/hooks/use-cart';
import { useEffect, Suspense } from 'react';
import { Header } from '@/components/landing/header';
import { Footer } from '@/components/landing/footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { CheckCircle } from 'lucide-react';

function OrderConfirmationContent() {
    const searchParams = useSearchParams();
    const orderId = searchParams.get('orderId');
    const { clearCart } = useCart();

    useEffect(() => {
        clearCart();
    }, [clearCart]);

    return (
        <div className="flex min-h-screen flex-col bg-background">
            <Header />
            <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center px-4 py-16 text-center sm:px-6 lg:px-8">
                <div className="mb-8 flex flex-col items-center gap-3">
                    <span className="inline-flex items-center rounded-full border border-primary/20 px-3 py-1 text-xs uppercase tracking-[0.3em] text-primary/70">
                        Order Complete
                    </span>
                    <h1 className="font-headline text-3xl font-semibold text-primary sm:text-4xl">
                        Thank You for Your Order!
                    </h1>
                    <p className="max-w-xl text-sm text-foreground/70 sm:text-base">
                        We’re preparing your fragrances for delivery. A confirmation email is on its way with more details.
                    </p>
                </div>

                <Card className="w-full max-w-xl border border-border/60 bg-card/90 p-6 text-left shadow-sm sm:p-8">
                    <CardHeader className="space-y-2">
                        <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-sm text-primary">
                            <CheckCircle className="h-5 w-5" />
                            Order Confirmed
                        </div>
                        <CardTitle className="font-headline text-2xl text-primary">
                            Order ID: {orderId || 'Pending'}
                        </CardTitle>
                        <CardDescription className="text-sm text-foreground/70">
                            Keep this ID handy for any inquiries about your order.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4 text-sm text-foreground/75 sm:text-base">
                        <p>Your cart has been cleared, and the fragrances you selected are now being prepared for shipment.</p>
                        <p>We’ll send tracking information as soon as your order ships. In the meantime, feel free to explore our latest collections.</p>
                        <Button asChild className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                            <Link href="/">Continue Shopping</Link>
                        </Button>
                    </CardContent>
                </Card>
            </main>
            <Footer />
        </div>
    );
}

function OrderConfirmationPage() {
    return (
        <Suspense fallback={
            <div className="flex min-h-screen flex-col items-center justify-center bg-background text-sm text-muted-foreground">
                <div>Loading...</div>
            </div>
        }>
            <OrderConfirmationContent />
        </Suspense>
    );
}

export default OrderConfirmationPage;
