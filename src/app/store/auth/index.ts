import { authReducer } from './auth.reducer';
import { AuthEffects } from './auth.effect';

export const authFeatureKey = 'auth';

export const authFeature = {
    name: authFeatureKey,
    reducer: authReducer,
};

export const authEffects = [AuthEffects];

export * from './auth.action';
export * from './auth.selector';
export * from './auth.state';
export * from '../../models/auth.model';
