import { createReducer, on } from '@ngrx/store';
import * as AuthActions from './auth.action';
import { initialAuthState } from './auth.state';

export const authReducer = createReducer(
    initialAuthState,

    on(AuthActions.loginRequest, state => ({
        ...state,
        loading: true,
        error: null,
    })),

    on(AuthActions.loginSuccess, (state, { user }) => ({
        ...state,
        loading: false,
        user,
        isAuthenticated: true,
    })),

    on(AuthActions.loginFailure, (state, { error }) => ({
        ...state,
        loading: false,
        error,
        isAuthenticated: false,
    })),

    on(AuthActions.logout, () => {
        localStorage.removeItem('auth_user');
        return initialAuthState;
    })
);
