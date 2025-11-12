import { Product, CartRequest, CartResponse, CachedData } from '../types';

const API_BASE_URL = 'https://itx-frontend-test.onrender.com/api';
const CACHE_DURATION = 60 * 60 * 1000; // 1 hora en milisegundos

class ApiService {
  private cache: Map<string, CachedData<any>> = new Map();

  private isCacheValid(timestamp: number): boolean {
    return Date.now() - timestamp < CACHE_DURATION;
  }

  private getCachedData<T>(key: string): T | null {
    const cached = this.cache.get(key);
    if (cached && this.isCacheValid(cached.timestamp)) {
      return cached.data;
    }
    return null;
  }

  private setCachedData<T>(key: string, data: T): void {
    this.cache.set(key, {
      data,
      timestamp: Date.now(),
    });
  }

  async getProducts(): Promise<Product[]> {
    const cacheKey = 'products';
    const cached = this.getCachedData<Product[]>(cacheKey);
    
    if (cached) {
      return cached;
    }

    const response = await fetch(`${API_BASE_URL}/product`);
    if (!response.ok) {
      throw new Error('Error fetching products');
    }
    
    const data = await response.json();
    this.setCachedData(cacheKey, data);
    return data;
  }

  async getProductById(id: string): Promise<Product> {
    const cacheKey = `product-${id}`;
    const cached = this.getCachedData<Product>(cacheKey);
    
    if (cached) {
      return cached;
    }

    const response = await fetch(`${API_BASE_URL}/product/${id}`);
    if (!response.ok) {
      throw new Error('Error fetching product details');
    }
    
    const data = await response.json();
    this.setCachedData(cacheKey, data);
    return data;
  }

  async addToCart(cartData: CartRequest): Promise<CartResponse> {
    const response = await fetch(`${API_BASE_URL}/cart`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(cartData),
    });

    if (!response.ok) {
      throw new Error('Error adding to cart');
    }

    return response.json();
  }
}

export const apiService = new ApiService();
