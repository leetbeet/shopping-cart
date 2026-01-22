import { render, screen, fireEvent } from '@testing-library/react';
import CartCard from '../components/CartCard';

vi.mock('../styles/CartCard.module.css', () => ({ default: {} }));

describe('CartCard component', () => {
  const props = {
    img: 'test-image.png',
    item: 'Test Item',
    price: 50,
    quantity: 2,
    onAdd: vi.fn(),
    onDelete: vi.fn(),
  };

  beforeEach(() => {
    props.onAdd.mockClear();
    props.onDelete.mockClear();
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

  test('initial input value matches quantity prop', () => {
    render(<CartCard {...props} />);
    const input = screen.getByLabelText(/Amount/i);
    expect(input.value).toBe('2');
  });

  test('increments and decrements quantity correctly and cannot go below 1', () => {
    render(<CartCard {...props} />);
    const input = screen.getByLabelText(/Amount/i);
    const addBtn = screen.getByText('+');
    const subBtn = screen.getByText('-');

    fireEvent.click(addBtn);
    expect(input.value).toBe('3');

    fireEvent.click(subBtn);
    expect(input.value).toBe('2');

    fireEvent.click(subBtn);
    fireEvent.click(subBtn);
    expect(input.value).toBe('1'); // cannot go below 1
  });

  test('calls onAdd when input value changes', () => {
    render(<CartCard {...props} />);
    const input = screen.getByLabelText(/Amount/i);

    fireEvent.change(input, { target: { value: '4' } });
    expect(input.value).toBe('4');
    expect(props.onAdd).toHaveBeenCalledWith(2); // previous value because onChange uses old value
  });

  test('calls onDelete when delete button is clicked', () => {
    render(<CartCard {...props} />);
    const delBtn = screen.getByLabelText(/delete button/i);
    fireEvent.click(delBtn);
    expect(props.onDelete).toHaveBeenCalledWith('Test Item');
  });

  test('updates total price when quantity changes', () => {
    render(<CartCard {...props} />);
    const addBtn = screen.getByText('+');

    fireEvent.click(addBtn);
    expect(screen.getByText('$ 150.00')).toBeInTheDocument();
  });
});
