
'use client';
import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { useCart } from '@/hooks/use-cart';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { placeOrder } from '@/app/actions';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { CreditCard, Lock } from 'lucide-react';

import type { CheckoutState } from '@/app/actions';

const initialState: CheckoutState = {
  orderId: null,
  errors: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} size="lg" className="w-full mt-6 bg-primary text-primary-foreground hover:bg-primary/90">
      {pending ? 'Placing Order...' : 'Place Order'}
    </Button>
  );
}

export function CheckoutForm() {
  const { cartItems, cartTotal, cartCount } = useCart();
  const [state, formAction] = useActionState(placeOrder as any, initialState);

  if (cartCount === 0) {
    return (
        <div className="text-center py-10">
            <p className="text-lg">Your cart is empty. Add some products to checkout.</p>
        </div>
    )
  }

  return (
    <form action={formAction} className="grid lg:grid-cols-3 gap-12 items-start">
        <div className="lg:col-span-2">
            <Card className="border-primary/20">
                <CardHeader>
                    <CardTitle className="text-2xl font-headline">Shipping & Payment</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div>
                        <h3 className="text-lg font-semibold mb-4 text-primary">Shipping Information</h3>
                        <div className="grid sm:grid-cols-2 gap-4">
                            <div>
                                <Label htmlFor="name">Full Name</Label>
                                <Input id="name" name="name" required />
                                {state?.errors?.name && <p className="text-destructive text-sm mt-1">{state.errors.name[0]}</p>}
                            </div>
                            <div>
                                <Label htmlFor="email">Email</Label>
                                <Input id="email" name="email" type="email" required />
                                {state?.errors?.email && <p className="text-destructive text-sm mt-1">{state.errors.email[0]}</p>}
                            </div>
                        </div>
                        <div className="mt-4">
                            <Label htmlFor="address">Address</Label>
                            <Input id="address" name="address" required />
                            {state?.errors?.address && <p className="text-destructive text-sm mt-1">{state.errors.address[0]}</p>}
                        </div>
                        <div className="grid sm:grid-cols-3 gap-4 mt-4">
                            <div>
                                <Label htmlFor="city">City</Label>
                                <Input id="city" name="city" required />
                                {state?.errors?.city && <p className="text-destructive text-sm mt-1">{state.errors.city[0]}</p>}
                            </div>
                            <div>
                                <Label htmlFor="zip">ZIP Code</Label>
                                <Input id="zip" name="zip" required />
                                {state?.errors?.zip && <p className="text-destructive text-sm mt-1">{state.errors.zip[0]}</p>}
                            </div>
                            <div>
                                <Label htmlFor="country">Country</Label>
                                <Input id="country" name="country" required />
                                {state?.errors?.country && <p className="text-destructive text-sm mt-1">{state.errors.country[0]}</p>}
                            </div>
                        </div>
                    </div>
                    <Separator />
                    <div>
                        <h3 className="text-lg font-semibold mb-4 text-primary">Payment Details</h3>
                         <div className="relative">
                            <Label htmlFor="cardnumber">Card Number</Label>
                            <CreditCard className="absolute left-3 top-9 h-5 w-5 text-muted-foreground" />
                            <Input id="cardnumber" name="cardnumber" placeholder="0000 0000 0000 0000" required className="pl-10"/>
                            {state?.errors?.cardnumber && <p className="text-destructive text-sm mt-1">{state.errors.cardnumber[0]}</p>}
                        </div>
                         <div className="mt-4">
                            <Label htmlFor="cardname">Name on Card</Label>
                            <Input id="cardname" name="cardname" required />
                             {state?.errors?.cardname && <p className="text-destructive text-sm mt-1">{state.errors.cardname[0]}</p>}
                        </div>
                        <div className="grid sm:grid-cols-2 gap-4 mt-4">
                            <div>
                                <Label htmlFor="expiry">Expiry (MM/YY)</Label>
                                <Input id="expiry" name="expiry" placeholder="MM / YY" required />
                                 {state?.errors?.expiry && <p className="text-destructive text-sm mt-1">{state.errors.expiry[0]}</p>}
                            </div>
                            <div className="relative">
                                <Label htmlFor="cvc">CVC</Label>
                                <Lock className="absolute left-3 top-9 h-5 w-5 text-muted-foreground" />
                                <Input id="cvc" name="cvc" placeholder="123" required className="pl-10" />
                                {state?.errors?.cvc && <p className="text-destructive text-sm mt-1">{state.errors.cvc[0]}</p>}
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
        <div className="lg:col-span-1">
            <Card className="sticky top-24 border-primary/20">
                <CardHeader>
                    <CardTitle className="text-2xl font-headline">Order Summary</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {cartItems.map(item => {
                            const productImage = PlaceHolderImages.find(p => p.id === item.imageId);
                            return (
                                <div key={item.id} className="flex items-center gap-4">
                                    <div className="relative w-16 h-16 rounded-md overflow-hidden">
                                        {productImage && (
                                            <Image
                                                src={productImage.imageUrl}
                                                alt={item.name}
                                                fill
                                                className="object-cover"
                                                data-ai-hint={productImage.imageHint}
                                            />
                                        )}
                                        <span className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                                          {item.quantity}
                                        </span>
                                    </div>
                                    <div className="flex-grow">
                                        <p className="font-semibold text-sm">{item.name}</p>
                                    </div>
                                    <p className="text-sm">${(item.price * item.quantity).toFixed(2)}</p>
                                </div>
                            );
                        })}
                    </div>
                    <Separator className="my-4"/>
                    <div className="space-y-2">
                        <div className="flex justify-between">
                            <span>Subtotal</span>
                            <span>${cartTotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between">
                            <span>Shipping</span>
                            <span>Free</span>
                        </div>
                        <Separator />
                        <div className="flex justify-between font-bold text-lg">
                            <span>Total</span>
                            <span>${cartTotal.toFixed(2)}</span>
                        </div>
                    </div>
                    <SubmitButton />
                </CardContent>
            </Card>
        </div>
    </form>
  );
}
