import { render, screen } from '@testing-library/react';
import App from './App';

test('renders hi neel link', () => {
  render(<App />);
  const linkElement = screen.getByRole('link', { name: /hi neel/i });
  expect(linkElement).toBeInTheDocument();
  expect(linkElement).toHaveAttribute('href', 'https://reactjs.org');
});

