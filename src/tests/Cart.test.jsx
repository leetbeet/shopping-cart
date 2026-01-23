import { render, screen, fireEvent } from '@testing-library/react';
import { describe, test, beforeEach, expect, vi } from 'vitest';
import Cart from '../components/Cart';
import { CartContext } from '../components/CartContext';
import { MemoryRouter } from 'react-router-dom';

const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

vi.mock('../components/Nav', () => ({
  default: () => <nav>Nav</nav>,
}));

vi.mock('../components/CartCard', () => ({
  default: ({ item, quantity }) => (
    <div>
      <p>{item}</p>
      <p>Qty: {quantity}</p>
    </div>
  ),
}));

describe('Cart component', () => {
  let contextValue;

  beforeEach(() => {
    vi.clearAllMocks();

    contextValue = {
      cartItems: [],
      deleteItem: vi.fn(),
      updateQuantity: vi.fn(),
      clearCart: vi.fn(),
    };

    render(
      <MemoryRouter>
        <CartContext.Provider value={contextValue}>
          <Cart />
        </CartContext.Provider>
      </MemoryRouter>
    );
  });

  test('renders empty cart message when cart is empty', () => {
    expect(
      screen.getByText(/your shopping cart is empty/i)
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /shop now/i }));
    expect(mockNavigate).toHaveBeenCalledWith('/shop');
  });

  test('renders cart items when cart is not empty', () => {
    contextValue.cartItems = [
      { img: 'x', item: 'Item 1', price: 10, quantity: 2 },
      { img: 'y', item: 'Item 2', price: 5, quantity: 3 },
    ];

    render(
      <MemoryRouter>
        <CartContext.Provider value={contextValue}>
          <Cart />
        </CartContext.Provider>
      </MemoryRouter>
    );

    expect(screen.getByText('Item 1')).toBeInTheDocument();
    expect(screen.getByText('Qty: 2')).toBeInTheDocument();
    expect(screen.getByText('Item 2')).toBeInTheDocument();
    expect(screen.getByText('Qty: 3')).toBeInTheDocument();
  });

  test('calculates and displays the correct total', () => {
    contextValue.cartItems = [
      { img: 'x', item: 'Item 1', price: 10, quantity: 2 },
      { img: 'y', item: 'Item 2', price: 5, quantity: 3 },
    ];

    render(
      <MemoryRouter>
        <CartContext.Provider value={contextValue}>
          <Cart />
        </CartContext.Provider>
      </MemoryRouter>
    );

    expect(screen.getByText(/total:\s*\$\s*35.00/i)).toBeInTheDocument();
  });

  test('calls clearCart when checkout is clicked', () => {
    contextValue.cartItems = [
      { img: 'x', item: 'Item 1', price: 10, quantity: 1 },
    ];

    render(
      <MemoryRouter>
        <CartContext.Provider value={contextValue}>
          <Cart />
        </CartContext.Provider>
      </MemoryRouter>
    );

    fireEvent.click(screen.getByRole('button', { name: /checkout/i }));
    expect(contextValue.clearCart).toHaveBeenCalledTimes(1);
  });
});
