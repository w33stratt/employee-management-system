import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { map, switchMap, of, delay, withLatestFrom, tap } from 'rxjs';
import * as EmployeeActions from './employee.action';
import { Store } from '@ngrx/store';
import { Employee } from '../../models/employee.model';

@Injectable()
export class EmployeeEffects {
    private actions$ = inject(Actions);
    private store = inject(Store);

    loadEmployees$ = createEffect(() =>
        this.actions$.pipe(
            ofType(EmployeeActions.loadEmployeesRequest),
            switchMap(() => {
                const stored = localStorage.getItem('employees');
                let employees: Employee[] = stored ? JSON.parse(stored) : [];

                if (employees.length === 0) {
                    employees = this.generateDummyEmployees();
                    localStorage.setItem('employees', JSON.stringify(employees));
                }

                return of(EmployeeActions.loadEmployeesSuccess({ employees })).pipe(delay(300));
            })
        )
    );

    loadEmployee$ = createEffect(() =>
        this.actions$.pipe(
            ofType(EmployeeActions.loadEmployeeRequest),
            switchMap(({ username }) => {
                const stored = localStorage.getItem('employees');
                const storedEmployees: Employee[] = stored ? JSON.parse(stored) : [];
                const emp = storedEmployees.find(e => e.username === username)
                    ?? this.generateDummyEmployees().find(e => e.username === username)
                    ?? null;
                return of(EmployeeActions.loadEmployeeSuccess({ employee: emp })).pipe(delay(200));
            })
        )
    );

    addEmployee$ = createEffect(() =>
        this.actions$.pipe(
            ofType(EmployeeActions.addEmployee),
            map(({ employee }) => {
                const stored = localStorage.getItem('employees');
                const employees: Employee[] = stored ? JSON.parse(stored) : [];
                const newEmployees = [employee, ...employees];
                localStorage.setItem('employees', JSON.stringify(newEmployees));
                return EmployeeActions.addEmployeeSuccess({ employee });
            })
        )
    );

    updateEmployee$ = createEffect(() =>
        this.actions$.pipe(
            ofType(EmployeeActions.updateEmployee),
            map(({ employee, oldUsername }) => {
                return EmployeeActions.updateEmployeeSuccess({ employee, oldUsername });
            })
        )
    );


    deleteEmployee$ = createEffect(() =>
        this.actions$.pipe(
            ofType(EmployeeActions.deleteEmployee),
            map(({ username }) => {
                const stored = localStorage.getItem('employees');
                const employees: Employee[] = stored ? JSON.parse(stored) : [];
                const updatedEmployees = employees.filter(e => e.username !== username);
                localStorage.setItem('employees', JSON.stringify(updatedEmployees));
                return EmployeeActions.deleteEmployeeSuccess({ username });
            })
        )
    );

    private generateDummyEmployees(): Employee[] {
        return Array.from({ length: 100 }).map((_, i) => ({
            username: `user${i + 1}`,
            firstName: `First${i + 1}`,
            lastName: `Last${i + 1}`,
            email: `user${i + 1}@company.com`,
            birthDate: new Date(1990, 0, (i % 28) + 1),
            basicSalary: 5_000_000 + i * 100_000,
            status: i % 2 === 0 ? 'Active' : 'Inactive',
            group: `Group ${((i % 5) + 1)}`,
            description: 'Dummy employee data',
        }));
    }
}
