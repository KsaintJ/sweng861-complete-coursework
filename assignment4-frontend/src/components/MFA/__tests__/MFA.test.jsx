import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from '@store';
import MFA from '../index';

describe('MFA Component', () => {
  beforeEach(() => {
    render(
      <Provider store={store}>
        <BrowserRouter>
          <MFA />
        </BrowserRouter>
      </Provider>
    );
  });

  it('renders MFA form', () => {
    expect(screen.getByText('Enter MFA Code')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Enter MFA code')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /verify/i })).toBeInTheDocument();
  });

  it('shows verification code', () => {
    const verificationText = screen.getByText(/Your verification code is:/i);
    expect(verificationText).toBeInTheDocument();
  });
});