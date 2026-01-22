import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Shop from '../components/Shop';
import { CartContext } from '../components/CartContext';

vi.mock('../styles/Shop.module.css', () => ({
  default: { loading: 'loading', error: 'error', productList: 'productList' },
}));

const fakeProducts = [
  {
    id: 1,
    title: 'Laptop',
    price: 1000,
    image: 'img1',
    category: 'electronics',
  },
  {
    id: 2,
    title: 'Monitor',
    price: 200,
    image: 'img2',
    category: 'electronics',
  },
];

describe('Shop component', () => {
  let addToCartMock;

  beforeEach(() => {
    global.fetch = vi.fn(() =>
      Promise.resolve({
        status: 200,
        json: async () => fakeProducts,
      })
    );
    addToCartMock = vi.fn();
  });

  test('shows loading initially', () => {
    fetch.mockReturnValue(new Promise(() => {}));
    render(
      <CartContext.Provider value={{ cartItems: [], addToCart: addToCartMock }}>
        <MemoryRouter>
          <Shop />
        </MemoryRouter>
      </CartContext.Provider>
    );
    expect(screen.getByText(/Loading.../i)).toBeInTheDocument();
  });

  test('shows error if fetch fails', async () => {
    fetch.mockRejectedValue(new Error('Network error'));
    render(
      <CartContext.Provider value={{ cartItems: [], addToCart: addToCartMock }}>
        <MemoryRouter>
          <Shop />
        </MemoryRouter>
      </CartContext.Provider>
    );

    await waitFor(() =>
      expect(
        screen.getByText(/A network error was encountered/i)
      ).toBeInTheDocument()
    );
  });

  test('renders products and allows adding to cart', async () => {
    render(
      <CartContext.Provider value={{ cartItems: [], addToCart: addToCartMock }}>
        <MemoryRouter>
          <Shop />
        </MemoryRouter>
      </CartContext.Provider>
    );

    // Wait for products to appear
    await waitFor(() => screen.getByText('Laptop'));
    expect(screen.getByText('Monitor')).toBeInTheDocument();

    // Find first card's Add To Cart and click
    const addButtons = screen.getAllByText('Add To Cart');
    fireEvent.click(addButtons[0]);

    // Quantity defaults to 1, Shop passes img/title/price/value
    expect(addToCartMock).toHaveBeenCalledWith('img1', 'Laptop', 1000, 1);
  });
});
