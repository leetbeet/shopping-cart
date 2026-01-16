import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Home from '../components/Home';

vi.mock('../imgs/wd-gaming-drive.png', () => ({
  default: 'drive.png',
}));

vi.mock('../components/Nav', () => ({
  default: () => <nav>Nav</nav>,
}));

describe('Home component', () => {
  test('renders heading and description', () => {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    );

    expect(
      screen.getByRole('heading', { name: /welcome to tech vault/i })
    ).toBeInTheDocument();

    expect(
      screen.getByText(/one-stop shop for reliable monitors/i)
    ).toBeInTheDocument();
  });

  test('renders image with alt text', () => {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    );

    const image = screen.getByAltText(/wd gaming drive/i);
    expect(image).toBeInTheDocument();
  });
});
