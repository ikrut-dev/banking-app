import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

vi.mock('axios', () => ({ default: { get: vi.fn().mockResolvedValue({
  data: { body: { accounts: [{ title: 'Demo', currency: 'eur', balance: 100 }] } }
}) }}));

test('renders a single account returned by the server', async () => {
  render(<App />);
  expect(await screen.findByText('Demo')).toBeInTheDocument();
});
