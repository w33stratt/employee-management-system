import { User } from '../../models/auth.model';

export interface AuthState {
    user: User | null;
    loading: boolean;
    error: string | null;
    isAuthenticated: boolean;
}

export const initialAuthState: AuthState = {
    user: null,
    loading: false,
    error: null,
    isAuthenticated: false,
};
