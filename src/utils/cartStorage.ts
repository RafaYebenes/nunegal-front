const CART_COUNT_KEY = 'cart_count';

export const cartStorage = {
  getCount(): number {
    const stored = localStorage.getItem(CART_COUNT_KEY);
    return stored ? parseInt(stored, 10) : 0;
  },

  setCount(count: number): void {
    localStorage.setItem(CART_COUNT_KEY, count.toString());
  },

  clear(): void {
    localStorage.removeItem(CART_COUNT_KEY);
  },
};
