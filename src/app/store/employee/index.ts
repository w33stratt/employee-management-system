import { EmployeeEffects } from './employee.effect';
import { employeeReducer } from './employee.reducer';


export const employeeFeatureKey = 'employee';

export const employeeFeature = {
    name: employeeFeatureKey,
    reducer: employeeReducer,
};

export const employeeEffects = [EmployeeEffects];

export * from './employee.action';
export * from './employee.selector';
export * from './employee.state';
