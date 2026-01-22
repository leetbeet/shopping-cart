import { render, screen, fireEvent } from '@testing-library/react';
import Card from '../components/Card';

vi.mock('../styles/Card.module.css', () => {
  return { default: {} };
});

const props = {
  img: 'test-image.png',
  item: 'Test Item',
  price: 99,
  onAdd: vi.fn(),
};

describe('Card component', () => {
  beforeEach(() => {
    props.onAdd.mockClear();
  });

  test('renders the item name and price', () => {
    render(<Card {...props} />);
    expect(screen.getByText(/Test Item/i)).toBeInTheDocument();
    expect(screen.getByText(/\$ 99/i)).toBeInTheDocument();
  });

  test('renders the image with correct src and alt', () => {
    render(<Card {...props} />);
    const img = screen.getByAltText(/Test Item/i);
    expect(img).toHaveAttribute('src', props.img);
    expect(img).toHaveAttribute('height', '250');
  });

  test('initial input value is 1', () => {
    render(<Card {...props} />);
    const input = screen.getByLabelText(/Amount/i);
    expect(input.value).toBe('1');
  });

  test('increments and decrements quantity, cannot go below 1', () => {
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
    fireEvent.click(subBtn);
    expect(input.value).toBe('1');
  });

  test('calls onAdd with current quantity on form submit', () => {
    render(<Card {...props} />);
    const form = screen.getByRole('form');

    const addBtn = screen.getByText('+');
    fireEvent.click(addBtn);

    fireEvent.submit(form);
    expect(props.onAdd).toHaveBeenCalledWith(2);
  });
});
