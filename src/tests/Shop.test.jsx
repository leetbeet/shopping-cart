import { MemoryRouter } from 'react-router-dom';
import { render, screen, waitFor } from '@testing-library/react';
import Shop from '../components/Shop';

vi.mock('../styles/Shop.module.css', () => {
  return {
    default: {
      loading: 'loading',
      error: 'error',
      productList: 'productList',
    },
  };
});

describe('Shop component', () => {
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

  beforeEach(() => {
    global.fetch = vi.fn();
  });

  test('shows loading initially', () => {
    fetch.mockReturnValue(new Promise(() => {}));
    render(
      <MemoryRouter>
        <Shop />
      </MemoryRouter>
    );
    expect(screen.getByText(/Loading.../i)).toBeInTheDocument();
  });

  test('shows error if fetch fails', async () => {
    fetch.mockRejectedValue(new Error('Network error'));
    render(
      <MemoryRouter>
        <Shop />
      </MemoryRouter>
    );
    await waitFor(() => {
      expect(
        screen.getByText(/A network error was encountered/i)
      ).toBeInTheDocument();
    });
  });

  test('renders products after successful fetch', async () => {
    fetch.mockResolvedValue({
      status: 200,
      json: async () => fakeProducts,
    });

    render(
      <MemoryRouter>
        <Shop />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText(/Laptop/i)).toBeInTheDocument();
      expect(screen.getByText(/Monitor/i)).toBeInTheDocument();
    });
  });
});
