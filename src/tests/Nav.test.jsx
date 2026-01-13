import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { expect, describe, test } from 'vitest';
import Nav from '../components/Nav';

describe('Nav component', () => {
  test('renders the title', () => {
    render(
      <MemoryRouter>
        <Nav />
      </MemoryRouter>
    );
    expect(screen.getByText('Tech Vault')).toBeInTheDocument();
  });

  test('renders all links with correct paths', () => {
    render(
      <MemoryRouter>
        <Nav />
      </MemoryRouter>
    );

    const homeLink = screen.getByText('Home');
    const shopLink = screen.getByText('Shop');
    const cartLink = screen.getByText('Cart');

    expect(homeLink.getAttribute('href')).toBe('/');
    expect(shopLink.getAttribute('href')).toBe('/shop');
    expect(cartLink.getAttribute('href')).toBe('/cart');
  });
});
