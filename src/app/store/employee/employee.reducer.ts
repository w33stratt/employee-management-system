import { createReducer, on } from '@ngrx/store';
import { initialState } from './employee.state';
import * as EmployeeActions from './employee.action';

export const employeeReducer = createReducer(
    initialState,

    on(EmployeeActions.loadEmployeesSuccess, (state, { employees }) => ({
        ...state,
        employees,
    })),

    on(EmployeeActions.loadEmployeeSuccess, (state, { employee }) => ({
        ...state,
        selectedEmployee: employee,
    })),

    on(EmployeeActions.addEmployeeSuccess, (state, { employee }) => {
        const newEmployees = [employee, ...state.employees];
        localStorage.setItem('employees', JSON.stringify(newEmployees));
        return {
            ...state,
            employees: newEmployees,
            addedEmployees: [employee, ...state.addedEmployees],
            selectedEmployee: employee,
            table: { ...state.table, page: 1 },
        };
    }),

    on(EmployeeActions.updateEmployeeSuccess, (state, { employee, oldUsername }) => {
        const key = oldUsername ?? employee.username;
        const updatedEmployees = state.employees.map(e =>
            e.username === key ? employee : e
        );
        const updatedAdded = state.addedEmployees.map(e =>
            e.username === key ? employee : e
        );
        localStorage.setItem('employees', JSON.stringify(updatedEmployees));
        return {
            ...state,
            employees: updatedEmployees,
            addedEmployees: updatedAdded,
            selectedEmployee: employee,
        };
    }),

    on(EmployeeActions.deleteEmployeeSuccess, (state, { username }) => {
        const updatedEmployees = state.employees.filter(e => e.username !== username);
        const updatedAdded = state.addedEmployees.filter(e => e.username !== username);
        localStorage.setItem('employees', JSON.stringify(updatedEmployees));
        return {
            ...state,
            employees: updatedEmployees,
            addedEmployees: updatedAdded,
            selectedEmployee: state.selectedEmployee?.username === username ? null : state.selectedEmployee,
            table: { ...state.table, page: 1 },
        };
    }),

    on(EmployeeActions.setPage, (state, { page }) => ({
        ...state,
        table: { ...state.table, page },
    })),

    on(EmployeeActions.setPageSize, (state, { pageSize }) => ({
        ...state,
        table: { ...state.table, pageSize, page: 1 },
    })),

    on(EmployeeActions.setSort, (state, { key, dir }) => ({
        ...state,
        table: { ...state.table, sortKey: key, sortDir: dir },
    })),

    on(EmployeeActions.setSearch, (state, { search }) => ({
        ...state,
        table: { ...state.table, search, page: 1 },
    }))
);
