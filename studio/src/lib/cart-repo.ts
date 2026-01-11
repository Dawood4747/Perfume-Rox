import { prisma } from './db';

export async function ensureCart(userId?: string, cartIdCookie?: string) {
  if (userId) {
    let cart = await prisma.cart.findFirst({ where: { userId, status: 'OPEN' } });
    if (!cart) cart = await prisma.cart.create({ data: { userId } });
    return cart.id;
  }
  if (cartIdCookie) {
    const existing = await prisma.cart.findUnique({ where: { id: cartIdCookie } });
    if (existing) return existing.id;
  }
  const guestCart = await prisma.cart.create({ data: {} });
  return guestCart.id;
}

export async function getCart(cartId: string) {
  return prisma.cart.findUnique({
    where: { id: cartId },
    include: { items: { include: { product: true } } },
  });
}

export async function addToCart(cartId: string, productId: string, quantity: number = 1) {
  const existing = await prisma.cartItem.findUnique({ where: { cartId_productId: { cartId, productId } } });
  if (existing) {
    return prisma.cartItem.update({ where: { id: existing.id }, data: { quantity: existing.quantity + quantity } });
  }
  return prisma.cartItem.create({ data: { cartId, productId, quantity } });
}

export async function updateCartItem(cartId: string, productId: string, quantity: number) {
  if (quantity <= 0) return removeFromCart(cartId, productId);
  const existing = await prisma.cartItem.findUnique({ where: { cartId_productId: { cartId, productId } } });
  if (!existing) return null;
  return prisma.cartItem.update({ where: { id: existing.id }, data: { quantity } });
}

export async function removeFromCart(cartId: string, productId: string) {
  const existing = await prisma.cartItem.findUnique({ where: { cartId_productId: { cartId, productId } } });
  if (!existing) return null;
  return prisma.cartItem.delete({ where: { id: existing.id } });
}

export async function clearCart(cartId: string) {
  await prisma.cartItem.deleteMany({ where: { cartId } });
}


