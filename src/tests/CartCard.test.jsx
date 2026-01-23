import { render, screen, fireEvent } from '@testing-library/react';
import CartCard from '../components/CartCard';

vi.mock('../styles/CartCard.module.css', () => ({ default: {} }));

describe('CartCard component', () => {
  let props;

  beforeEach(() => {
    props = {
      img: 'test-image.png',
      item: 'Test Item',
      price: 50,
      quantity: 2,
      onAdd: vi.fn(),
      onDelete: vi.fn(),
    };
  });

  test('renders item name and total price', () => {
    render(<CartCard {...props} />);
    expect(screen.getByText(/Test Item/i)).toBeInTheDocument();
    expect(screen.getByText('$ 100.00')).toBeInTheDocument();
  });

  test('renders the image with correct src and alt', () => {
    render(<CartCard {...props} />);
    const img = screen.getByAltText(/Test Item/i);
    expect(img).toHaveAttribute('src', props.img);
    expect(img).toHaveAttribute('height', '150');
  });

  test('input value matches quantity prop', () => {
    render(<CartCard {...props} />);
    const input = screen.getByLabelText(/Amount/i);
    expect(input.value).toBe('2');
  });

  test('calls onAdd with correct quantity when + or - is clicked', () => {
    render(<CartCard {...props} />);
    const addBtn = screen.getByText('+');
    const subBtn = screen.getByText('-');

    fireEvent.click(addBtn);
    expect(props.onAdd).toHaveBeenCalledWith(3);

    fireEvent.click(subBtn);
    expect(props.onAdd).toHaveBeenCalledWith(1); // cannot go below 1
  });

  test('calls onAdd with correct quantity when input value changes', () => {
    render(<CartCard {...props} />);
    const input = screen.getByLabelText(/Amount/i);

    fireEvent.change(input, { target: { value: '5' } });
    expect(props.onAdd).toHaveBeenCalledWith(5);
  });

  test('calls onDelete when delete button is clicked', () => {
    render(<CartCard {...props} />);
    const delBtn = screen.getByLabelText(/delete button/i);

    fireEvent.click(delBtn);
    expect(props.onDelete).toHaveBeenCalledWith('Test Item');
  });

  test('total price reflects quantity prop', () => {
    const { rerender } = render(<CartCard {...props} />);
    expect(screen.getByText('$ 100.00')).toBeInTheDocument();

    // Simulate changing quantity prop
    props.quantity = 4;
    rerender(<CartCard {...props} />);
    expect(screen.getByText('$ 200.00')).toBeInTheDocument();
  });
});
