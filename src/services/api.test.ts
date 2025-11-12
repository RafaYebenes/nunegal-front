import { apiService } from './api';

describe('API Service', () => {
  beforeEach(() => {
    // Clear cache before each test
    (apiService as any).cache.clear();
  });

  describe('getProducts', () => {
    it('should fetch products successfully', async () => {
      const products = await apiService.getProducts();
      expect(Array.isArray(products)).toBe(true);
      expect(products.length).toBeGreaterThan(0);
    });

    it('should return cached data on second call', async () => {
      const firstCall = await apiService.getProducts();
      const secondCall = await apiService.getProducts();
      expect(firstCall).toEqual(secondCall);
    });
  });

  describe('getProductById', () => {
    it('should fetch product details successfully', async () => {
      const products = await apiService.getProducts();
      const firstProductId = products[0].id;
      
      const product = await apiService.getProductById(firstProductId);
      expect(product).toBeDefined();
      expect(product.id).toBe(firstProductId);
    });
  });
});
