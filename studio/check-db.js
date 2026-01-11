const Database = require('better-sqlite3');
const path = require('path');

console.log('🔍 Checking Database...\n');

try {
  const dbPath = path.join(__dirname, 'prisma', 'dev.db');
  const db = new Database(dbPath, { readonly: true });

  // Get all tables
  console.log('📋 Tables in database:');
  const tables = db.prepare("SELECT name FROM sqlite_master WHERE type='table'").all();
  tables.forEach(table => {
    console.log(`  - ${table.name}`);
  });

  // Get users
  console.log('\n👥 Users:');
  const users = db.prepare("SELECT id, email, name, role FROM User").all();
  users.forEach(user => {
    console.log(`  - ${user.name} (${user.email}) - Role: ${user.role}`);
  });

  // Get products count
  console.log('\n🛍️  Products:');
  const productCount = db.prepare("SELECT COUNT(*) as count FROM Product").get();
  console.log(`  - Total: ${productCount.count} products`);

  // Show first few products
  const products = db.prepare("SELECT id, name, price, stock, status FROM Product LIMIT 5").all();
  products.forEach(product => {
    console.log(`  - ${product.name} - $${product.price} (${product.stock} in stock) - ${product.status}`);
  });

  db.close();
  console.log('\n✅ Database check complete!');
} catch (error) {
  console.error('❌ Error:', error.message);
}
