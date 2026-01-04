import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';
import { GoogleOAuthProvider } from '@react-oauth/google';

// Mock GoogleLogin
vi.mock('@react-oauth/google', async () => {
    const actual = await vi.importActual('@react-oauth/google');
    return {
        ...actual,
        GoogleLogin: () => <button>Sign in with Google</button>,
        GoogleOAuthProvider: ({ children }) => <div>{children}</div>
    };
});

describe('App Component', () => {
    it('renders landing page initially', () => {
        render(
            <GoogleOAuthProvider clientId="test">
                <App />
            </GoogleOAuthProvider>
        );

        expect(screen.getByText(/AI-Powered Document Reviews/i)).toBeInTheDocument();
        expect(screen.getByText(/Sign in with Google/i)).toBeInTheDocument();
    });
});
