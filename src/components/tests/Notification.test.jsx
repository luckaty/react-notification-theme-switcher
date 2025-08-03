import { render, screen, fireEvent } from '@testing-library/react';
import Notification from '../Notification';

describe('Notification component', () => {
  it('renders success message with green background', () => {
    const { container } = render(<Notification message="Success!" type="success" />);
    const alertBox = container.firstChild;
    expect(alertBox).toHaveClass('bg-green-500');
    expect(screen.getByText(/Success!/i)).toBeInTheDocument();
  });

  it('renders error message with red background', () => {
    const { container } = render(<Notification message="Error!" type="error" />);
    const alertBox = container.firstChild;
    expect(alertBox).toHaveClass('bg-red-500');
    expect(screen.getByText(/Error!/i)).toBeInTheDocument();
  });

  it('hides the message when close button is clicked', () => {
    render(<Notification message="Dismiss me" type="success" />);
    const closeBtn = screen.getByRole('button', { name: /close/i });
    fireEvent.click(closeBtn);
    expect(screen.queryByText(/Dismiss me/i)).not.toBeInTheDocument();
  });
});
