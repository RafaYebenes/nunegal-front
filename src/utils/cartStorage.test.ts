import { cartStorage } from './cartStorage';

describe('Cart Storage', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('should return 0 when no cart count is stored', () => {
    const count = cartStorage.getCount();
    expect(count).toBe(0);
  });

  it('should store and retrieve cart count', () => {
    cartStorage.setCount(5);
    const count = cartStorage.getCount();
    expect(count).toBe(5);
  });

  it('should update cart count', () => {
    cartStorage.setCount(3);
    cartStorage.setCount(7);
    const count = cartStorage.getCount();
    expect(count).toBe(7);
  });

  it('should clear cart count', () => {
    cartStorage.setCount(10);
    cartStorage.clear();
    const count = cartStorage.getCount();
    expect(count).toBe(0);
  });
});
