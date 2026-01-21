import { render, screen, fireEvent } from '@testing-library/react';
import Card from '../components/Card';

// Mock CSS module
vi.mock('../components/Card.module.css', () => ({}));

const props = {
  img: 'test-image.png',
  item: 'Test Item',
  price: 99,
};

describe('Card component', () => {
  test('renders the item name and price', () => {
    render(<Card {...props} />);
    expect(screen.getByText(/Test Item/i)).toBeInTheDocument();
    expect(screen.getByText(/\$ 99/i)).toBeInTheDocument();
  });

  test('renders the image with correct src and alt', () => {
    render(<Card {...props} />);
    const img = screen.getByAltText(/Test Item/i);
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute('src', props.img);
    expect(img).toHaveAttribute('height', '250');
  });

  test('initial input value is 1', () => {
    render(<Card {...props} />);
    const input = screen.getByLabelText(/Amount/i);
    expect(input.value).toBe('1');
  });

  test('increments value when + button is clicked', () => {
    render(<Card {...props} />);
    const input = screen.getByLabelText(/Amount/i);
    const addBtn = screen.getByText('+');
    fireEvent.click(addBtn);
    expect(input.value).toBe('2');
    fireEvent.click(addBtn);
    expect(input.value).toBe('3');
  });

  test('decrements value when - button is clicked but not below 0', () => {
    render(<Card {...props} />);
    const input = screen.getByLabelText(/Amount/i);
    const addBtn = screen.getByText('+');
    const subBtn = screen.getByText('-');

    fireEvent.click(addBtn);
    fireEvent.click(addBtn);
    expect(input.value).toBe('3');

    fireEvent.click(subBtn);
    expect(input.value).toBe('2');

    fireEvent.click(subBtn);
    expect(input.value).toBe('1');

    fireEvent.click(subBtn);
    expect(input.value).toBe('1'); // cannot go below 1
  });

  test('renders the Add To Cart button', () => {
    render(<Card {...props} />);
    expect(screen.getByText(/Add To Cart/i)).toBeInTheDocument();
  });
});
