const Product = require('../models/Product');

class ProductController {
  // Create a new product
  static async createProduct(productData) {
    try {
      const product = new Product(productData);
      const savedProduct = await product.save();
      console.log('Product created successfully:', savedProduct);
      return savedProduct;
    } catch (error) {
      console.error('Error creating product:', error.message);
      throw error;
    }
  }

  // Read a product by ID
  static async getProductById(id) {
    try {
      const product = await Product.findById(id);
      if (!product) {
        throw new Error('Product not found');
      }
      console.log('Product found:', product);
      return product;
    } catch (error) {
      console.error('Error fetching product:', error.message);
      throw error;
    }
  }

  // Read all products
  static async getAllProducts() {
    try {
      const products = await Product.find();
      console.log(`Found ${products.length} products`);
      return products;
    } catch (error) {
      console.error('Error fetching products:', error.message);
      throw error;
    }
  }

  // Update a product by ID
  static async updateProduct(id, updateData) {
    try {
      const product = await Product.findByIdAndUpdate(
        id,
        updateData,
        { 
          new: true, // Return updated document
          runValidators: true // Run schema validations
        }
      );
      if (!product) {
        throw new Error('Product not found');
      }
      console.log('Product updated successfully:', product);
      return product;
    } catch (error) {
      console.error('Error updating product:', error.message);
      throw error;
    }
  }

  // Delete a product by ID
  static async deleteProduct(id) {
    try {
      const product = await Product.findByIdAndDelete(id);
      if (!product) {
        throw new Error('Product not found');
      }
      console.log('Product deleted successfully:', product);
      return product;
    } catch (error) {
      console.error('Error deleting product:', error.message);
      throw error;
    }
  }

  // Find products by category
  static async getProductsByCategory(category) {
    try {
      const products = await Product.find({ category });
      console.log(`Found ${products.length} products in category: ${category}`);
      return products;
    } catch (error) {
      console.error('Error fetching products by category:', error.message);
      throw error;
    }
  }
}

module.exports = ProductController;