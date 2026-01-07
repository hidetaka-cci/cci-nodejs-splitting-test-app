import { describe, it, expect } from 'vitest';

// 0.5〜2秒のランダムなスリープを生成
const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
const randomSleep = () => sleep(500 + Math.random() * 1500);

describe('Cart', () => {
  it('should add item to cart', async () => {
    await randomSleep();
    const cart = { items: [] };
    cart.items.push({ productId: 1, quantity: 1, price: 29.99 });
    expect(cart.items.length).toBe(1);
  });

  it('should remove item from cart', async () => {
    await randomSleep();
    const cart = {
      items: [
        { productId: 1, quantity: 1 },
        { productId: 2, quantity: 2 },
      ],
    };
    cart.items = cart.items.filter(item => item.productId !== 1);
    expect(cart.items.length).toBe(1);
  });

  it('should update item quantity in cart', async () => {
    await randomSleep();
    const cart = { items: [{ productId: 1, quantity: 1 }] };
    cart.items[0].quantity = 3;
    expect(cart.items[0].quantity).toBe(3);
  });

  it('should calculate cart total', async () => {
    await randomSleep();
    const cart = {
      items: [
        { price: 29.99, quantity: 2 },
        { price: 19.99, quantity: 1 },
      ],
    };
    const total = cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    expect(total).toBe(79.97);
  });

  it('should clear cart', async () => {
    await randomSleep();
    const cart = {
      items: [
        { productId: 1, quantity: 1 },
        { productId: 2, quantity: 2 },
      ],
    };
    cart.items = [];
    expect(cart.items.length).toBe(0);
  });

  it('should validate cart item quantity', async () => {
    await randomSleep();
    const item = { productId: 1, quantity: 5, maxQuantity: 10 };
    const isValid = item.quantity > 0 && item.quantity <= item.maxQuantity;
    expect(isValid).toBe(true);
  });

  it('should apply discount to cart', async () => {
    await randomSleep();
    const cart = { total: 100, discount: 10 };
    const finalTotal = cart.total - cart.discount;
    expect(finalTotal).toBe(90);
  });

  it('should check cart item availability', async () => {
    await randomSleep();
    const cart = {
      items: [
        { productId: 1, available: true },
        { productId: 2, available: false },
      ],
    };
    const allAvailable = cart.items.every(item => item.available);
    expect(allAvailable).toBe(false);
  });

  it('should count items in cart', async () => {
    await randomSleep();
    const cart = {
      items: [
        { productId: 1, quantity: 2 },
        { productId: 2, quantity: 3 },
        { productId: 3, quantity: 1 },
      ],
    };
    const totalItems = cart.items.reduce((sum, item) => sum + item.quantity, 0);
    expect(totalItems).toBe(6);
  });

  it('should merge carts', async () => {
    await randomSleep();
    const cart1 = { items: [{ productId: 1, quantity: 1 }] };
    const cart2 = { items: [{ productId: 2, quantity: 2 }] };
    const merged = { items: [...cart1.items, ...cart2.items] };
    expect(merged.items.length).toBe(2);
  });
});

