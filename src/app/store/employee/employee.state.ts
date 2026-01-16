import { Employee } from "../../models/employee.model";

export interface EmployeeTableState {
    page: number;
    pageSize: number;
    sortKey: string | null;
    sortDir: 'asc' | 'desc';
    search: Record<string, string>;
}

export interface EmployeeState {
    employees: Employee[];
    addedEmployees: Employee[];
    selectedEmployee: Employee | null;
    table: EmployeeTableState;
}

export const initialState: EmployeeState = {
    employees: [],
    addedEmployees: [],
    selectedEmployee: null,
    table: {
        page: 1,
        pageSize: 10,
        sortKey: null,
        sortDir: 'asc',
        search: {},
    },
};
