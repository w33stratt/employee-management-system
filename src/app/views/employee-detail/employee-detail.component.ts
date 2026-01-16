import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router'; // <-- import RouterModule
import { Store } from '@ngrx/store';
import * as EmployeeActions from '../../store/employee/employee.action';
import * as EmployeeSelectors from '../../store/employee/employee.selector';
import { AsyncPipe } from '@angular/common';
import { RupiahPipe } from '../../pipes/RupiahPipe';

@Component({
  standalone: true,
  selector: 'app-employee-detail',
  imports: [CommonModule, AsyncPipe, RouterModule, RupiahPipe],
  templateUrl: './employee-detail.component.html',
})
export class EmployeeDetailComponent implements OnInit {
  private store = inject(Store);
  private route = inject(ActivatedRoute);

  employee$ = this.store.select(EmployeeSelectors.selectSelectedEmployee);

  ngOnInit() {
    const username = this.route.snapshot.paramMap.get('id');
    if (username) this.store.dispatch(EmployeeActions.loadEmployeeRequest({ username }));
  }
}
