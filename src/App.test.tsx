import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders homepage', () => {
  render(<App />);
  expect(screen.getByText('Lancer votre projet')).toBeInTheDocument();
  expect(screen.getByText('Authentification securisee')).toBeInTheDocument();
});
