const connectDB = require('./config/database');
const ProductController = require('./controllers/productController');

// Connect to database
connectDB();

// Demo function to showcase all CRUD operations
async function demonstrateCRUD() {
  try {
    console.log('=== CRUD Operations Demo ===\n');

    // CREATE - Create new products
    console.log('1. Creating products...');
    const product1 = await ProductController.createProduct({
      name: 'wireless headphones',
      price: 99.99,
      category: 'Electronics'
    });

    const product2 = await ProductController.createProduct({
      name: 'running shoes',
      price: 129.50,
      category: 'Sports'
    });

    console.log('\n');

    // READ - Get all products
    console.log('2. Reading all products...');
    const allProducts = await ProductController.getAllProducts();
    console.log('\n');

    // READ - Get product by ID
    console.log('3. Reading product by ID...');
    const foundProduct = await ProductController.getProductById(product1._id);
    console.log('\n');

    // UPDATE - Update a product
    console.log('4. Updating product...');
    const updatedProduct = await ProductController.updateProduct(product1._id, {
      price: 89.99,
      name: 'premium wireless headphones'
    });
    console.log('\n');

    // READ - Get products by category
    console.log('5. Reading products by category...');
    const electronicsProducts = await ProductController.getProductsByCategory('Electronics');
    console.log('\n');

    // DELETE - Delete a product
    console.log('6. Deleting product...');
    await ProductController.deleteProduct(product2._id);
    console.log('\n');

    // Final check - Get all remaining products
    console.log('7. Final product list...');
    await ProductController.getAllProducts();

  } catch (error) {
    console.error('Demo error:', error.message);
  } finally {
    // Close database connection
    process.exit(0);
  }
}

// Run the demo
demonstrateCRUD();