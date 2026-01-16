import { createFeatureSelector, createSelector } from '@ngrx/store';
import { EmployeeState } from './employee.state';

export const selectEmployeeState =
    createFeatureSelector<EmployeeState>('employee');

export const selectSelectedEmployee = createSelector(
    selectEmployeeState,
    state => state.selectedEmployee
);

export const selectEmployees = createSelector(
    selectEmployeeState,
    state => state.employees
);

export const selectTable = createSelector(
    selectEmployeeState,
    state => state.table
);

export const selectFilteredEmployees = createSelector(
    selectEmployees,
    selectTable,
    (employees, table) => {
        let data = employees;
        for (const [key, value] of Object.entries(table.search)) {
            if (!value) continue;
            data = data.filter(employee =>
                String((employee as any)[key])
                    .toLowerCase()
                    .includes(value.toLowerCase())
            );
        }
        if (!table.sortKey) return data;
        return [...data].sort((a: any, b: any) => {
            const aVal = String(a[table.sortKey!]);
            const bVal = String(b[table.sortKey!]);
            return table.sortDir === 'asc'
                ? aVal.localeCompare(bVal)
                : bVal.localeCompare(aVal);
        });
    }
);

export const selectTotalEmployees = createSelector(
    selectFilteredEmployees,
    data => data.length
);

export const selectTotalPages = createSelector(
    selectFilteredEmployees,
    selectTable,
    (data, table) =>
        Math.max(1, Math.ceil(data.length / table.pageSize))
);

export const selectVisibleEmployees = createSelector(
    selectFilteredEmployees,
    selectTable,
    (data, table) => {
        const start = (table.page - 1) * table.pageSize;
        return data.slice(start, start + table.pageSize);
    }
);
