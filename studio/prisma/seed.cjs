const { PrismaClient } = require('@prisma/client');
const productsJson = require('../src/lib/products.json');
const prisma = new PrismaClient();

async function main() {
  const items = productsJson.products;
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

  // Seed admin user
  const adminEmail = 'admin@example.com';
  const adminPassword = 'password';
  // For demo purposes - in production use proper password hashing
  const passwordHash = adminPassword; // Store as plain text for demo
  await prisma.user.upsert({
    where: { email: adminEmail },
    update: { role: 'ADMIN', passwordHash },
    create: { email: adminEmail, name: 'Admin User', role: 'ADMIN', passwordHash },
  });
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
