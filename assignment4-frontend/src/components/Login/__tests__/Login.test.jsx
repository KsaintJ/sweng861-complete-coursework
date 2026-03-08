import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from '@store';
import Login from '../index';

describe('Login Component', () => {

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
});

  beforeEach(() => {
    render(
      <Provider store={store}>
        <BrowserRouter>
          <Login />
        </BrowserRouter>
      </Provider>
    );
  });

  it('renders all login options', () => {
    const standardLoginButton = screen.getByRole('button', { name: /Standard Login/i });
    const appleButton = screen.getByRole('button', { name: /Sign in with Apple/i });
    const linkedInButton = screen.getByRole('button', { name: /Sign in with LinkedIn/i });

    expect(standardLoginButton).toBeInTheDocument();
    expect(appleButton).toBeInTheDocument();
    expect(linkedInButton).toBeInTheDocument();
  });

  it('renders the sign in header', () => {
    expect(screen.getByText('Sign in')).toBeInTheDocument();
    expect(screen.getByText('Choose your login method')).toBeInTheDocument();
  });
});