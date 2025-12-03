# Mongoose Product CRUD Application

A complete Node.js application demonstrating Mongoose model creation, validation, CRUD operations, and pre-save hooks.

## Features

- **Product Model** with comprehensive validation
- **Complete CRUD Operations** (Create, Read, Update, Delete)
- **Pre-save Hook** that automatically capitalizes product names
- **Field Validation** for name, price, and category
- **Error Handling** for all operations

## Installation

1. Install dependencies:
```bash
npm install
```

2. Set up MongoDB:
   - Install MongoDB locally or use MongoDB Atlas
   - Update the `MONGODB_URI` in `.env` file

3. Run the application:
```bash
npm start
```

## Product Model Schema

- **name**: String (required, 2-100 characters, trimmed)
- **price**: Number (required, must be positive)
- **category**: String (required, enum: Electronics, Clothing, Books, Home, Sports, Other)
- **timestamps**: Automatically added createdAt and updatedAt

## CRUD Operations

### Create Product
```javascript
const product = await ProductController.createProduct({
  name: 'laptop computer',
  price: 999.99,
  category: 'Electronics'
});
```

### Read Product
```javascript
// Get by ID
const product = await ProductController.getProductById(productId);

// Get all products
const products = await ProductController.getAllProducts();

// Get by category
const electronics = await ProductController.getProductsByCategory('Electronics');
```

### Update Product
```javascript
const updated = await ProductController.updateProduct(productId, {
  price: 899.99,
  name: 'gaming laptop'
});
```

### Delete Product
```javascript
await ProductController.deleteProduct(productId);
```

## Pre-save Hook

The model includes a pre-save hook that automatically capitalizes the first letter of each word in the product name:

- Input: `"wireless headphones"` → Output: `"Wireless Headphones"`
- Input: `"GAMING MOUSE"` → Output: `"Gaming Mouse"`

## Validation Features

- Name must be 2-100 characters
- Price must be positive number
- Category must be from predefined list
- All fields are required and trimmed