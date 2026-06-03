import React from 'react';
import { render, screen, act } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from './App';

// Mock getMeditationForDate to return a known meditation
jest.mock('./data/meditations', () => ({
  getMeditationForDate: () => ({
    id: '2026-05-27',
    quote: 'TODO LO QUE OÍMOS ES UNA OPINIÓN, NO UN HECHO.',
    latin: 'Omnia opinio',
    conceptTranslation: 'Todo es interpretación',
    author: 'Marco Aurelio',
    era: 'Roma · 170 d. C.',
    source: 'Meditaciones · Libro VIII · Meditación 6',
    explanation: 'Test explanation.',
    context: 'Test context.',
    references: [
      {
        title: 'Meditations, Book VIII, 6',
        url: 'https://example.com',
      },
      {
        title: 'How to Think Like a Roman Emperor',
        author: 'Donald Robertson',
        url: 'https://example.com/robertson',
      },
    ],
  }),
}));

describe('App', () => {
  let onlineSpy;

  beforeEach(() => {
    onlineSpy = jest.spyOn(navigator, 'onLine', 'get').mockReturnValue(true);
  });

  afterEach(() => {
    onlineSpy.mockRestore();
  });

  it('renders the meditation quote on the intro screen', () => {
    render(<App />);
    expect(
      screen.getByText(/TODO LO QUE OÍMOS ES UNA OPINIÓN/)
    ).toBeInTheDocument();
  });

  it('does not show detail content on the intro screen', () => {
    render(<App />);
    expect(screen.queryByText('Test explanation.')).not.toBeInTheDocument();
    expect(screen.queryByText('Roma · 170 d. C.')).not.toBeInTheDocument();
  });

  it('shows the detail screen after opening', async () => {
    render(<App />);

    const openButton = screen.getByRole('button', { name: /Abrir meditación/i });
    await act(async () => {
      openButton.click();
    });

    expect(screen.getByText('Marco Aurelio')).toBeInTheDocument();
    expect(screen.getByText('Roma · 170 d. C.')).toBeInTheDocument();
    expect(screen.getByText(/Meditaciones · Libro VIII/)).toBeInTheDocument();
    expect(screen.getByText('Test explanation.')).toBeInTheDocument();
    expect(screen.getByText('Test context.')).toBeInTheDocument();
  });

  it('formats references as "Title, Author"', async () => {
    render(<App />);

    const openButton = screen.getByRole('button', { name: /Abrir meditación/i });
    await act(async () => {
      openButton.click();
    });

    expect(screen.getByText('Meditations, Book VIII, 6')).toBeInTheDocument();
    expect(
      screen.getByText('How to Think Like a Roman Emperor, Donald Robertson')
    ).toBeInTheDocument();
  });

  it('returns to the intro screen on Escape', async () => {
    render(<App />);

    const openButton = screen.getByRole('button', { name: /Abrir meditación/i });
    await act(async () => {
      openButton.click();
    });
    expect(screen.getByText('Test explanation.')).toBeInTheDocument();

    await act(async () => {
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    });

    expect(screen.queryByText('Test explanation.')).not.toBeInTheDocument();
    expect(
      screen.getByText(/TODO LO QUE OÍMOS ES UNA OPINIÓN/)
    ).toBeInTheDocument();
  });

  it('does not show offline banner when online', () => {
    render(<App />);
    const banner = screen.getByRole('status');
    expect(banner).not.toHaveClass('visible');
  });

  it('shows offline banner when offline', () => {
    onlineSpy.mockReturnValue(false);
    render(<App />);
    const banner = screen.getByRole('status');
    expect(banner).toHaveClass('visible');
  });
});
