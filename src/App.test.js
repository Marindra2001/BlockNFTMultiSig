// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders BlockNFTMultiSig title', () => {
    render(<App />);
    const titleElement = screen.getByText(/BlockNFTMultiSig/i);
    expect(titleElement).toBeInTheDocument();
});
