// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders ChainNFTNetwork title', () => {
    render(<App />);
    const titleElement = screen.getByText(/ChainNFTNetwork/i);
    expect(titleElement).toBeInTheDocument();
});
