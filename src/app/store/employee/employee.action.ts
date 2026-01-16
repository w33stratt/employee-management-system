import { createAction, props } from '@ngrx/store';
import { Employee } from '../../models/employee.model';

export const loadEmployeesRequest = createAction('[Employee] Load Request');
export const loadEmployeesSuccess = createAction('[Employee] Load Success', props<{ employees: Employee[] }>());
export const loadEmployeeRequest = createAction('[Employee] Load Detail Request', props<{ username: string }>());
export const loadEmployeeSuccess = createAction('[Employee] Load Detail Success', props<{ employee: Employee | null }>());
export const addEmployee = createAction('[Employee] Add', props<{ employee: Employee }>());
export const addEmployeeSuccess = createAction('[Employee] Add Success', props<{ employee: Employee }>());
export const updateEmployee = createAction('[Employee] Update', props<{ employee: Employee; oldUsername?: string }>());
export const updateEmployeeSuccess = createAction('[Employee] Update Success', props<{ employee: Employee; oldUsername?: string }>());
export const deleteEmployee = createAction('[Employee] Delete', props<{ username: string }>());
export const deleteEmployeeSuccess = createAction('[Employee] Delete Success', props<{ username: string }>());
export const setPage = createAction('[Employee Table] Set Page', props<{ page: number }>());
export const setPageSize = createAction('[Employee Table] Set Page Size', props<{ pageSize: number }>());
export const setSort = createAction('[Employee Table] Set Sort', props<{ key: string; dir: 'asc' | 'desc' }>());
export const setSearch = createAction('[Employee Table] Set Search', props<{ search: Record<string, string> }>());
