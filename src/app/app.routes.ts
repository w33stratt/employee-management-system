import { Routes } from '@angular/router';
import { authGuard } from './guard/auth.guard';

export const routes: Routes = [
    // =====================
    // LOGIN (NO LAYOUT)
    // =====================
    {
        path: 'login',
        loadComponent: () =>
            import('./views/login/login.component')
                .then(m => m.LoginComponent),
    },

    // =====================
    // MAIN LAYOUT
    // =====================
    {
        path: '',
        loadComponent: () =>
            import('./layout/main-layout/main-layout.component')
                .then(m => m.MainLayoutComponent),
        canActivate: [authGuard],
        children: [
            {
                path: 'employees',
                loadComponent: () =>
                    import('./views/employee-list/employee-list.component')
                        .then(m => m.EmployeeListComponent),
            },
            {
                path: 'employees/add',
                loadComponent: () =>
                    import('./views/add-employee/add-employee.component')
                        .then(m => m.AddEmployeeComponent),
            },
            {
                path: 'employees/:id',
                loadComponent: () =>
                    import('./views/employee-detail/employee-detail.component')
                        .then(m => m.EmployeeDetailComponent),
            },
        ],
    },

    // =====================
    // DEFAULT
    // =====================
    { path: '**', redirectTo: 'login' },
];
