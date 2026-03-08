import { describe, it, expect, vi } from 'vitest';
import { render } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from '@store';
import GoogleAuthButton from '../GoogleAuthButton';

// Mock Google's gsi client
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => vi.fn()
  };
});

beforeEach(() => {
  // Mock Google global object
  global.google = {
    accounts: {
      id: {
        initialize: vi.fn(),
        renderButton: vi.fn()
      }
    }
  };

  // Mock fetch for Google auth requests
  global.fetch = vi.fn(() =>
    Promise.resolve({
      ok: true,
      json: () => Promise.resolve({ token: 'mock-token' })
    })
  );
});

describe('GoogleAuthButton Component', () => {
  it('renders the button container', () => {
    const { container } = render(
      <Provider store={store}>
        <BrowserRouter>
          <GoogleAuthButton />
        </BrowserRouter>
      </Provider>
    );
    
    expect(container.querySelector('#googleBtn')).toBeInTheDocument();
  });

  it('has correct button styling', () => {
    const { container } = render(
      <Provider store={store}>
        <BrowserRouter>
          <GoogleAuthButton />
        </BrowserRouter>
      </Provider>
    );
    
    const buttonContainer = container.querySelector('#googleBtn');
    expect(buttonContainer).toHaveClass('w-full');
    expect(buttonContainer).toHaveClass('flex');
    expect(buttonContainer).toHaveClass('justify-center');
  });
});