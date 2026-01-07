import { describe, it, expect } from 'vitest';

// 0.5〜2秒のランダムなスリープを生成
const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
const randomSleep = () => sleep(500 + Math.random() * 1500);

describe('Analytics', () => {
  it('should calculate total sales', async () => {
    await randomSleep();
    const sales = [100, 200, 150, 300, 250];
    const total = sales.reduce((sum, amount) => sum + amount, 0);
    expect(total).toBe(1000);
  });

  it('should calculate average order value', async () => {
    await randomSleep();
    const orders = [
      { total: 99.99 },
      { total: 149.99 },
      { total: 79.99 },
    ];
    const average = orders.reduce((sum, o) => sum + o.total, 0) / orders.length;
    expect(average).toBeCloseTo(109.99, 2);
  });

  it('should track page views', async () => {
    await randomSleep();
    const pageViews = [
      { page: '/home', views: 1000 },
      { page: '/products', views: 500 },
      { page: '/cart', views: 200 },
    ];
    const totalViews = pageViews.reduce((sum, pv) => sum + pv.views, 0);
    expect(totalViews).toBe(1700);
  });

  it('should calculate conversion rate', async () => {
    await randomSleep();
    const visitors = 1000;
    const conversions = 50;
    const conversionRate = (conversions / visitors) * 100;
    expect(conversionRate).toBe(5);
  });

  it('should generate sales report by date range', async () => {
    await randomSleep();
    const sales = [
      { date: '2024-01-01', amount: 100 },
      { date: '2024-01-02', amount: 200 },
      { date: '2024-01-03', amount: 150 },
    ];
    const startDate = '2024-01-01';
    const endDate = '2024-01-02';
    const filtered = sales.filter(
      s => s.date >= startDate && s.date <= endDate,
    );
    expect(filtered.length).toBe(2);
  });

  it('should calculate customer lifetime value', async () => {
    await randomSleep();
    const customer = {
      totalOrders: 10,
      averageOrderValue: 99.99,
      purchaseFrequency: 2,
    };
    const clv = customer.totalOrders * customer.averageOrderValue;
    expect(clv).toBe(999.9);
  });

  it('should analyze product performance', async () => {
    await randomSleep();
    const products = [
      { id: 1, sales: 100, revenue: 9999 },
      { id: 2, sales: 50, revenue: 4999 },
      { id: 3, sales: 200, revenue: 19999 },
    ];
    const topProduct = products.reduce((top, p) =>
      p.revenue > top.revenue ? p : top,
    );
    expect(topProduct.id).toBe(3);
  });

  it('should track user engagement metrics', async () => {
    await randomSleep();
    const metrics = {
      activeUsers: 1000,
      sessions: 1500,
      averageSessionDuration: 300, // seconds
    };
    const sessionsPerUser = metrics.sessions / metrics.activeUsers;
    expect(sessionsPerUser).toBe(1.5);
  });

  it('should calculate revenue growth rate', async () => {
    await randomSleep();
    const currentRevenue = 10000;
    const previousRevenue = 8000;
    const growthRate = ((currentRevenue - previousRevenue) / previousRevenue) * 100;
    expect(growthRate).toBe(25);
  });

  it('should aggregate statistics by category', async () => {
    await randomSleep();
    const data = [
      { category: 'Electronics', sales: 5000 },
      { category: 'Electronics', sales: 3000 },
      { category: 'Accessories', sales: 2000 },
    ];
    const aggregated = data.reduce((acc, item) => {
      acc[item.category] = (acc[item.category] || 0) + item.sales;
      return acc;
    }, {} as Record<string, number>);
    expect(aggregated['Electronics']).toBe(8000);
    expect(aggregated['Accessories']).toBe(2000);
  });
});

