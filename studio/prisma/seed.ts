import { PrismaClient } from '@prisma/client';
import productsJson from '../src/lib/products.json';

const prisma = new PrismaClient();

async function main() {
  const items = (productsJson as any).products as Array<{
    id: string;
    name: string;
    description: string;
    price: number;
    imageId: string;
    status: 'active' | 'inactive';
    stock: number;
  }>;

  for (const p of items) {
    await prisma.product.upsert({
      where: { id: p.id },
      update: {
        name: p.name,
        description: p.description,
        price: p.price,
        imageId: p.imageId,
        status: p.status,
        stock: p.stock,
      },
      create: {
        id: p.id,
        name: p.name,
        description: p.description,
        price: p.price,
        imageId: p.imageId,
        status: p.status,
        stock: p.stock,
      },
    });
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });



