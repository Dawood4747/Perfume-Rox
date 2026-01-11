
'use server';

import { getPersonalizedFragranceRecommendations } from '@/ai/flows/personalized-fragrance-recommendations';
import { z } from 'zod';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { createProduct as createDbProduct, updateProductById, deleteProductById } from '@/lib/products-repo';
import { cookies } from 'next/headers';
import { ensureCart, addToCart as addToCartDb, updateCartItem as updateCartItemDb, removeFromCart as removeFromCartDb, clearCart as clearCartDb, getCart as getCartDb } from '@/lib/cart-repo';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { supabaseAdmin, BUCKET_NAME } from '@/lib/supabase';
import { randomUUID } from 'crypto';
import { prisma } from '@/lib/db';

export type CheckoutState = {
  orderId: string | null;
  errors: {
    name?: string[];
    email?: string[];
    address?: string[];
    city?: string[];
    zip?: string[];
    country?: string[];
    cardnumber?: string[];
    cardname?: string[];
    expiry?: string[];
    cvc?: string[];
  } | null;
};

export type RecommenderState = {
  recommendations: string | null;
  error: string | null;
};

export type FormState = {
  message: string | null;
  errors: {
    id?: string[];
    name?: string[];
    description?: string[];
    price?: string[];
    imageId?: string[];
    imageUrl?: string[];
    status?: string[];
    stock?: string[];
  } | null;
};

const recommendationsSchema = z.object({
  preferences: z.string().min(10, { message: 'Please describe your preferences in more detail.' }),
});

export async function getRecommendations(prevState: RecommenderState, formData: FormData): Promise<RecommenderState> {
  const validatedFields = recommendationsSchema.safeParse({
    preferences: formData.get('preferences'),
  });

  if (!validatedFields.success) {
    return {
      recommendations: null,
      error: validatedFields.error.flatten().fieldErrors.preferences?.[0] || 'Invalid input.',
    };
  }

  try {
    const result = await getPersonalizedFragranceRecommendations({
      preferences: validatedFields.data.preferences,
    });
    return {
      recommendations: result.recommendations,
      error: null,
    };
  } catch (error) {
    console.error(error);
    return {
      recommendations: null,
      error: 'An unexpected error occurred. Please try again later.',
    };
  }
}


const checkoutSchema = z.object({
  name: z.string().min(2, 'Name is required.'),
  email: z.string().email('Invalid email address.'),
  address: z.string().min(5, 'Address is required.'),
  city: z.string().min(2, 'City is required.'),
  zip: z.string().min(5, 'Valid ZIP code is required.'),
  country: z.string().min(2, 'Country is required.'),
  cardnumber: z.string().regex(/^(?:\d{4} ){3}\d{4}$/, 'Invalid card number.'),
  cardname: z.string().min(2, 'Name on card is required.'),
  expiry: z.string().regex(/^(0[1-9]|1[0-2])\s*\/\s*(\d{2})$/, 'Invalid expiry date (MM/YY).'),
  cvc: z.string().regex(/^\d{3,4}$/, 'Invalid CVC.'),
});


export async function placeOrder(prevState: CheckoutState, formData: FormData): Promise<CheckoutState> {
  const validatedFields = checkoutSchema.safeParse(Object.fromEntries(formData.entries()));

  if (!validatedFields.success) {
    return {
      orderId: null,
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }
  
  // Persist order in DB and clear cart
  const cookieStore = await cookies();
  const cartId = cookieStore.get('cartId')?.value;
  const cart = cartId ? await getCartDb(cartId) : null;

  const subtotalCents = Math.round((cart?.items || []).reduce((acc: number, it: any) => acc + it.product.price * it.quantity, 0) * 100);
  const totalCents = subtotalCents; // shipping/tax simulated 0

  // Create order & items; decrement stock
  const { name, email, address, city, zip, country } = validatedFields.data as any;
  const createdOrderId = await (async () => {
    if (!cart || cart.items.length === 0) return `PRX-${Date.now()}`;
    const order = await prisma.$transaction(async (tx) => {
      const o = await tx.order.create({
        data: {
          userId: undefined,
          currency: 'USD',
          subtotalCents,
          totalCents,
          status: 'PAID',
          email,
          customerName: name,
          addressLine1: address,
          city,
          postalCode: zip,
          country,
          placedAt: new Date(),
          items: {
            create: cart.items.map((it: any) => ({
              productId: it.productId,
              quantity: it.quantity,
              unitPriceCents: Math.round(it.product.price * 100),
              productName: it.product.name,
            })),
          },
        },
        select: { id: true },
      });

      // decrement stock
      for (const it of cart.items as any[]) {
        await tx.product.update({
          where: { id: it.productId },
          data: { stock: { decrement: it.quantity } },
        });
      }

      // clear cart
      await tx.cartItem.deleteMany({ where: { cartId } });

      return o;
    });
    return order.id;
  })();

  redirect(`/order-confirmation?orderId=${createdOrderId}`);

  return {
    orderId: createdOrderId,
    errors: null,
  };
}

const productSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(2, 'Product name is required.'),
  description: z.string().min(10, 'Description must be at least 10 characters.'),
  price: z.coerce.number().positive('Price must be a positive number.'),
  imageId: z.string().optional(),
  imageUrl: z.string().optional(),
  status: z.enum(['active', 'inactive']),
  stock: z.coerce.number().int().min(0, 'Stock cannot be negative.'),
}).refine((data) => data.imageId || data.imageUrl, {
  message: 'Please select an image or upload one.',
  path: ['imageId'],
});

// NOTE: In a real application, these actions would interact with a database.
// For demonstration purposes, we are logging to the console and revalidating the path.

export async function addProduct(prevState: FormState, formData: FormData): Promise<FormState> {
  const validatedFields = productSchema.safeParse(Object.fromEntries(formData.entries()));

  if (!validatedFields.success) {
    return {
      message: 'Failed to create product.',
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { id, ...payload } = validatedFields.data;
  await createDbProduct(payload as any);

  revalidatePath('/admin/products');
  redirect('/admin/products');

  return {
    message: null,
    errors: null,
  };
}

export async function updateProduct(prevState: FormState, formData: FormData): Promise<FormState> {
  const validatedFields = productSchema.safeParse(Object.fromEntries(formData.entries()));

  if (!validatedFields.success) {
    return {
      message: 'Failed to update product.',
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { id, ...payload } = validatedFields.data;
  if (!id) {
    return {
      message: 'Failed to update product.',
      errors: { id: ['Missing product id.'] },
    };
  }
  await updateProductById(id, payload);

  revalidatePath(`/admin/products`);
  revalidatePath(`/admin/products/${validatedFields.data.id}/edit`);
  redirect('/admin/products');

  return {
    message: null,
    errors: null,
  };
}


export async function deleteProduct(productId: string) {
  if (!productId) {
    return { message: 'Product ID is required.'};
  }
  await deleteProductById(productId);

  revalidatePath('/admin/products');
  return { message: `Successfully deleted product.` };
}

const signInSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1, "Password is required"),
});

export async function signIn(prevState: any, formData: FormData) {
  const validatedFields = signInSchema.safeParse(Object.fromEntries(formData.entries()));
  if (!validatedFields.success) {
    return { success: false, error: 'Invalid email or password format.' };
  }

  const { email, password } = validatedFields.data;

  // In a real application, you would look up the user in a database
  // and verify the password hash. For this demo, we use hardcoded values.
  if (email === 'admin@example.com' && password === 'password') {
    const user = { email: 'admin@example.com', name: 'Admin User' };
    const expires = new Date(Date.now() + 24 * 60 * 60 * 1000 * 7); // 7 days
    const session = JSON.stringify(user); // In a real app, you'd use a secure session library like iron-session

    (await cookies()).set('session', session, {
      expires,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      path: '/',
    });
    
    return { success: true, redirectUrl: '/admin' };
  }

  return { success: false, error: 'Invalid email or password.' };
}


export async function signOut() {
    (await cookies()).delete('session');
    redirect('/login');
}

// --- Cart server actions (DB) ---
export async function serverEnsureCart() {
  const session = await getServerSession(authOptions);
  const userId = (session?.user as { id?: string } | undefined)?.id;
  const cookieStore = await cookies();
  const existing = cookieStore.get('cartId')?.value;
  const cartId = await ensureCart(userId, existing);
  cookieStore.set('cartId', cartId, { path: '/', httpOnly: true, sameSite: 'lax' });
  return cartId;
}

export async function serverAddToCart(productId: string, quantity: number = 1) {
  const cartId = await serverEnsureCart();
  await addToCartDb(cartId, productId, quantity);
  revalidatePath('/cart');
  return { cartId, success: true };
}

export async function serverUpdateCartItem(productId: string, quantity: number) {
  const cartId = (await serverEnsureCart());
  await updateCartItemDb(cartId, productId, quantity);
  revalidatePath('/cart');
  return { cartId, success: true };
}

export async function serverRemoveFromCart(productId: string) {
  const cartId = (await serverEnsureCart());
  await removeFromCartDb(cartId, productId);
  revalidatePath('/cart');
  return { cartId, success: true };
}

export async function serverClearCart() {
  const cartId = (await serverEnsureCart());
  await clearCartDb(cartId);
  revalidatePath('/cart');
  return { cartId, success: true };
}

// --- Image Upload Actions ---

export async function createSignedUpload(fileName: string, fileType: string) {
  try {
    const sanitizedFileName = fileName.replace(/[^a-zA-Z0-9.-]/g, '_');
    const key = `products/${randomUUID()}-${sanitizedFileName}`;
    
    const { data, error } = await supabaseAdmin()
      .storage
      .from(BUCKET_NAME)
      .createSignedUploadUrl(key, { upsert: false }); // URL valid for 60 seconds

    if (error) {
      console.error('Supabase upload URL error:', error);
      throw new Error('Failed to create upload URL');
    }

    const publicUrl = `https://obavccinmfkapubrjcir.supabase.co/storage/v1/object/public/${BUCKET_NAME}/${key}`;

    return {
      uploadUrl: data.signedUrl,
      fileKey: key,
      publicUrl,
    };
  } catch (error) {
    console.error('createSignedUpload error:', error);
    throw new Error('Failed to create signed upload URL');
  }
}
