import React from 'react';
import { render, screen } from '@testing-library/react';
import axios from 'axios';
import App from './App';

vi.mock('axios', () => ({ default: { get: vi.fn().mockResolvedValue({
  data: { body: { accounts: [{ title: 'Demo', currency: 'eur', balance: 100 }] } }
}) }}));

test('renders a single account returned by the server', async () => {
  render(<App />);
  expect(await screen.findByText('Demo')).toBeInTheDocument();
});

test('shows a clear message when the accounts service is unavailable', async () => {
  axios.get.mockRejectedValueOnce(new Error('Service unavailable'));
  render(<App />);
  expect(await screen.findByRole('status')).toHaveTextContent('Account data is currently unavailable.');
  expect(axios.get).toHaveBeenLastCalledWith('/api/accounts');
  expect(screen.queryByText(/undefined/)).not.toBeInTheDocument();
});
