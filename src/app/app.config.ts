import { ApplicationConfig, provideBrowserGlobalErrorListeners, isDevMode, APP_INITIALIZER, inject } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideStore, Store } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { provideState } from '@ngrx/store';
import * as AuthActions from './store/auth';
import { routes } from './app.routes';
import { employeeFeature, employeeEffects } from './store/employee';
import { authFeature, authEffects } from './store/auth';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideStore(),
    provideState(employeeFeature),
    provideState(authFeature),
    provideEffects([
      ...employeeEffects,
      ...authEffects,
    ]),
    provideStoreDevtools({ maxAge: 25, logOnly: !isDevMode() }),
    {
      provide: APP_INITIALIZER,
      multi: true,
      useFactory: () => {
        const store = inject(Store);
        return () => {
          store.dispatch(AuthActions.restoreSession());
        };
      },
    },
  ]
};
