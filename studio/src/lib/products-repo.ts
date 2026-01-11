import { prisma } from './db';
import { Product as JsonProduct } from './products';

export async function listProducts(params?: { query?: string; skip?: number; take?: number; }): Promise<JsonProduct[]> {
  const { query, skip, take } = params ?? {};
  const where = query
    ? {
        OR: [
          { name: { contains: query, mode: 'insensitive' } },
          { description: { contains: query, mode: 'insensitive' } },
        ],
      }
    : undefined;

  const rows = await prisma.product.findMany({
    where,
    skip,
    take,
    orderBy: { createdAt: 'desc' },
  });

  // Map DB model to current UI Product shape
  return rows.map((r) => ({
    id: r.id,
    name: r.name,
    description: r.description,
    price: r.price,
    imageId: r.imageId || '',
    imageUrl: r.imageUrl || null,
    status: r.status as 'active' | 'inactive',
    stock: r.stock,
  }));
}

export async function getProductById(id: string): Promise<JsonProduct | null> {
  const r = await prisma.product.findUnique({ where: { id } });
  if (!r) return null;
  return {
    id: r.id,
    name: r.name,
    description: r.description,
    price: r.price,
    imageId: r.imageId || '',
    imageUrl: r.imageUrl || null,
    status: r.status as 'active' | 'inactive',
    stock: r.stock,
  };
}

export async function createProduct(input: Omit<JsonProduct, 'id'>): Promise<string> {
  const r = await prisma.product.create({
    data: {
      name: input.name,
      description: input.description,
      price: input.price,
      imageId: input.imageId || null,
      imageUrl: input.imageUrl || null,
      status: input.status,
      stock: input.stock,
    },
    select: { id: true },
  });
  return r.id;
}

export async function updateProductById(id: string, input: Partial<Omit<JsonProduct, 'id'>>): Promise<void> {
  await prisma.product.update({
    where: { id },
    data: {
      name: input.name,
      description: input.description,
      price: input.price,
      imageId: input.imageId || null,
      imageUrl: input.imageUrl || null,
      status: input.status,
      stock: input.stock,
    },
  });
}

export async function deleteProductById(id: string): Promise<void> {
  await prisma.product.delete({ where: { id } });
}



