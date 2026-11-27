import { describe, it, expect, beforeEach } from 'vitest';
import authReducer, { setCredentials, logout, updateUser } from '../authSlice';

describe('authSlice', () => {
    beforeEach(() => {
        localStorage.clear();
    });

    it('stores credentials on setCredentials and clears on logout', () => {
        const user = {
            _id: 'u1',
            name: 'Admin',
            email: 'admin@example.com',
            role: 3,
            active: true,
        };

        const loggedIn = authReducer(undefined, setCredentials({ user, token: 'jwt-token' }));
        expect(loggedIn.isAuthenticated).toBe(true);
        expect(loggedIn.token).toBe('jwt-token');
        expect(localStorage.getItem('token')).toBe('jwt-token');

        const updated = authReducer(loggedIn, updateUser({ ...user, name: 'Root Admin' }));
        expect(updated.user?.name).toBe('Root Admin');

        const loggedOut = authReducer(updated, logout());
        expect(loggedOut.isAuthenticated).toBe(false);
        expect(loggedOut.user).toBeNull();
        expect(loggedOut.token).toBeNull();
        expect(localStorage.getItem('token')).toBeNull();
    });
});
