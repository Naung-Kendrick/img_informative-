import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import authReducer from '../../../store/authSlice';
import RoleGuard from '../RoleGuard';

function renderWithAuth(authState: { user: { _id: string; name: string; email: string; role: number; active: boolean } | null; token: string | null; isAuthenticated: boolean }, minRole: number) {
    const store = configureStore({
        reducer: { auth: authReducer },
        preloadedState: { auth: authState },
    });

    return render(
        <Provider store={store}>
            <MemoryRouter initialEntries={['/protected']}>
                <Routes>
                    <Route path="/login" element={<div>Login Page</div>} />
                    <Route
                        path="/protected"
                        element={
                            <RoleGuard minRole={minRole}>
                                <div>Protected Content</div>
                            </RoleGuard>
                        }
                    />
                </Routes>
            </MemoryRouter>
        </Provider>
    );
}

describe('RoleGuard', () => {
    it('redirects unauthenticated visitors to /login', () => {
        renderWithAuth({ user: null, token: null, isAuthenticated: false }, 2);
        expect(screen.getByText('Login Page')).toBeInTheDocument();
    });

    it('denies access when user role is below minRole', () => {
        renderWithAuth(
            {
                user: { _id: 'u1', name: 'Staff', email: 'staff@example.com', role: 1, active: true },
                token: 't',
                isAuthenticated: true,
            },
            3
        );
        expect(screen.queryByText('Protected Content')).not.toBeInTheDocument();
        expect(screen.getByText('Root Admin')).toBeInTheDocument();
    });

    it('renders children when user meets minRole', () => {
        renderWithAuth(
            {
                user: { _id: 'u2', name: 'Root', email: 'root@example.com', role: 3, active: true },
                token: 't',
                isAuthenticated: true,
            },
            3
        );
        expect(screen.getByText('Protected Content')).toBeInTheDocument();
    });
});
