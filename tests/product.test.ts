import { describe, it, expect } from 'vitest';

// 0.5〜2秒のランダムなスリープを生成
const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
const randomSleep = () => sleep(500 + Math.random() * 1500);

describe('Product', () => {
  it('should search products by name', async () => {
    await randomSleep();
    const products = [
      { id: 1, name: 'Laptop' },
      { id: 2, name: 'Mouse' },
      { id: 3, name: 'Keyboard' },
    ];
    const searchTerm = 'Laptop';
    const results = products.filter(p => p.name.includes(searchTerm));
    expect(results.length).toBe(1);
  });

  it('should retrieve product details by ID', async () => {
    await randomSleep();
    const productId = 1;
    const product = { id: productId, name: 'Laptop', price: 999.99, description: 'High-performance laptop' };
    expect(product.id).toBe(productId);
    expect(product.name).toBeTruthy();
  });

  it('should filter products by category', async () => {
    await randomSleep();
    const products = [
      { id: 1, category: 'Electronics' },
      { id: 2, category: 'Electronics' },
      { id: 3, category: 'Accessories' },
    ];
    const electronics = products.filter(p => p.category === 'Electronics');
    expect(electronics.length).toBe(2);
  });

  it('should validate product price', async () => {
    await randomSleep();
    const product = { id: 1, price: 99.99 };
    const isValid = product.price > 0;
    expect(isValid).toBe(true);
  });

  it('should sort products by price', async () => {
    await randomSleep();
    const products = [
      { id: 1, price: 99.99 },
      { id: 2, price: 49.99 },
      { id: 3, price: 149.99 },
    ];
    const sorted = products.sort((a, b) => a.price - b.price);
    expect(sorted[0].price).toBe(49.99);
  });

  it('should check product availability status', async () => {
    await randomSleep();
    const product = { id: 1, inStock: true, stock: 10 };
    const isAvailable = product.inStock && product.stock > 0;
    expect(isAvailable).toBe(true);
  });

  it('should get products by brand', async () => {
    await randomSleep();
    const products = [
      { id: 1, brand: 'BrandA' },
      { id: 2, brand: 'BrandA' },
      { id: 3, brand: 'BrandB' },
    ];
    const brandAProducts = products.filter(p => p.brand === 'BrandA');
    expect(brandAProducts.length).toBe(2);
  });

  it('should calculate product rating', async () => {
    await randomSleep();
    const ratings = [5, 4, 5, 3, 4];
    const average = ratings.reduce((sum, r) => sum + r, 0) / ratings.length;
    expect(average).toBe(4.2);
  });

  it('should validate product SKU format', async () => {
    await randomSleep();
    const sku = 'PROD-12345';
    const isValid = sku.startsWith('PROD-') && sku.length > 5;
    expect(isValid).toBe(true);
  });

  it('should list featured products', async () => {
    await randomSleep();
    const products = [
      { id: 1, featured: true },
      { id: 2, featured: false },
      { id: 3, featured: true },
    ];
    const featured = products.filter(p => p.featured);
    expect(featured.length).toBe(2);
  });
});

