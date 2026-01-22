import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Nav from '../components/Nav';
import { CartContext } from '../components/CartContext';

describe('Nav component', () => {
  test('renders the title', () => {
    render(
      <CartContext.Provider value={{ cartItems: [] }}>
        <MemoryRouter>
          <Nav />
        </MemoryRouter>
      </CartContext.Provider>
    );
    expect(screen.getByText('Tech Vault')).toBeInTheDocument();
  });

  test('renders all links with correct paths', () => {
    render(
      <CartContext.Provider value={{ cartItems: [] }}>
        <MemoryRouter>
          <Nav />
        </MemoryRouter>
      </CartContext.Provider>
    );

    const homeLink = screen.getByText('Home');
    const shopLink = screen.getByText('Shop');
    const cartLink = screen.getByText('Cart (0)');

    expect(homeLink.getAttribute('href')).toBe('/');
    expect(shopLink.getAttribute('href')).toBe('/shop');
    expect(cartLink.getAttribute('href')).toBe('/cart');
  });

  test('shows correct cart count from context', () => {
    const cartItems = [
      { item: 'Mouse', quantity: 2 },
      { item: 'Keyboard', quantity: 1 },
    ];
    render(
      <CartContext.Provider value={{ cartItems }}>
        <MemoryRouter>
          <Nav />
        </MemoryRouter>
      </CartContext.Provider>
    );

    expect(screen.getByText('Cart (2)')).toBeInTheDocument();
  });
});
