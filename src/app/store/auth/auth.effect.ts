import { Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { delay, map, of, switchMap, tap } from 'rxjs';
import * as AuthActions from './auth.action';

@Injectable()
export class AuthEffects {
    private actions$ = inject(Actions);
    private router = inject(Router);

    private dummyUser = {
        username: 'admin',
        password: 'admin123',
        role: 'admin' as const,
    };

    login$ = createEffect(() =>
        this.actions$.pipe(
            ofType(AuthActions.loginRequest),
            switchMap(({ username, password }) => {
                if (
                    username === this.dummyUser.username &&
                    password === this.dummyUser.password
                ) {
                    return of(
                        AuthActions.loginSuccess({
                            user: { username, role: this.dummyUser.role },
                        })
                    ).pipe(delay(500));
                }

                return of(
                    AuthActions.loginFailure({
                        error: 'Username atau password salah',
                    })
                ).pipe(delay(500));
            })
        )
    );

    persistLogin$ = createEffect(
        () =>
            this.actions$.pipe(
                ofType(AuthActions.loginSuccess),
                tap(({ user }) =>
                    localStorage.setItem('auth_user', JSON.stringify(user))
                )
            ),
        { dispatch: false }
    );

    restoreSession$ = createEffect(() =>
        this.actions$.pipe(
            ofType(AuthActions.restoreSession),
            map(() => {
                const stored = localStorage.getItem('auth_user');
                if (!stored) {
                    return AuthActions.loginFailure({ error: '' });
                }
                return AuthActions.loginSuccess({ user: JSON.parse(stored) });
            })
        )
    );

    loginRedirect$ = createEffect(
        () =>
            this.actions$.pipe(
                ofType(AuthActions.loginSuccess),
                tap(() => this.router.navigate(['/employees']))
            ),
        { dispatch: false }
    );

    logoutRedirect$ = createEffect(
        () =>
            this.actions$.pipe(
                ofType(AuthActions.logout),
                tap(() => this.router.navigate(['/login']))
            ),
        { dispatch: false }
    );

}
