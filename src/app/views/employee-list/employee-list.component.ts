import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import * as EmployeeSelectors from '../../store/employee/employee.selector';
import * as EmployeeActions from '../../store/employee/employee.action';
import { CustomTableComponent } from '../../components/custom-table/custom-table.component';
import { TableColumn, TableSearch } from '../../components/custom-table/custom-table.types';

@Component({
  standalone: true,
  selector: 'app-employee-list',
  imports: [CommonModule, RouterLink, CustomTableComponent],
  templateUrl: './employee-list.component.html',
})
export class EmployeeListComponent implements OnInit {
  private store = inject(Store);

  employees$ = this.store.select(EmployeeSelectors.selectVisibleEmployees);
  totalPages$ = this.store.select(EmployeeSelectors.selectTotalPages);
  totalEmployees$ = this.store.select(EmployeeSelectors.selectTotalEmployees);
  table$ = this.store.select(EmployeeSelectors.selectTable);

  notification = signal<{ message: string; type: 'edit' | 'delete' } | null>(null);

  columns: TableColumn[] = [
    { key: 'username', label: 'Username', sortable: true },
    { key: 'email', label: 'Email' },
    { key: 'status', label: 'Status' },
  ];

  searches: TableSearch[] = [
    { key: 'username', placeholder: 'Search username' },
    { key: 'email', placeholder: 'Search email' },
  ];

  ngOnInit() {
    this.store.dispatch(EmployeeActions.loadEmployeesRequest());
  }

  delete(username: string) {
    this.store.dispatch(EmployeeActions.deleteEmployee({ username }));
    this.showNotification(`Employee ${username} deleted`, 'delete');
  }

  showNotification(message: string, type: 'edit' | 'delete') {
    this.notification.set({ message, type });
    setTimeout(() => this.notification.set(null), 3000);
  }

  onPageChange(page: number) { this.store.dispatch(EmployeeActions.setPage({ page })); }
  onPageSizeChange(pageSize: number) { this.store.dispatch(EmployeeActions.setPageSize({ pageSize })); }
  onSort(e: { key: string; dir: 'asc' | 'desc' }) { this.store.dispatch(EmployeeActions.setSort(e)); }
  onSearch(search: Record<string, string>) { this.store.dispatch(EmployeeActions.setSearch({ search })); }
}
