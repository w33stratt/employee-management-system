import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, AbstractControl, ValidationErrors, FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { Store } from '@ngrx/store';
import * as EmployeeSelectors from '../../store/employee/employee.selector';
import * as EmployeeActions from '../../store/employee/employee.action';
import { filter, take } from 'rxjs';

@Component({
  standalone: true,
  selector: 'app-add-employee',
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './add-employee.component.html',
})
export class AddEmployeeComponent implements OnInit {
  private store = inject(Store);
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  today = new Date().toISOString().slice(0, 16);
  groupSearchControl = this.fb.control('');
  form!: FormGroup;
  isGroupOpen = false;
  isEdit = false;
  usernameParam: string | null = null;
  notification = signal<{ message: string; type: 'success' | 'error' } | null>(null);

  allGroups = ['IT', 'HR', 'Finance', 'Marketing', 'Operations', 'Sales', 'Admin', 'Legal', 'R&D', 'Support'];
  filteredGroups = [...this.allGroups];

  ngOnInit() {
    this.usernameParam = this.route.snapshot.queryParamMap.get('username');
    this.isEdit = !!this.usernameParam;
    this.store.dispatch(EmployeeActions.loadEmployeesRequest());
    this.form = this.fb.group({
      username: ['', Validators.required],
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      birthDate: ['', [Validators.required, this.birthDateValidator]],
      basicSalary: ['', [Validators.required, Validators.pattern(/^\d+$/)]],
      status: ['Active', Validators.required],
      group: ['', Validators.required],
      description: ['', Validators.required],
    });

    if (this.isEdit && this.usernameParam) {
      this.store.dispatch(EmployeeActions.loadEmployeeRequest({ username: this.usernameParam }));
      this.store.select(EmployeeSelectors.selectSelectedEmployee)
        .pipe(filter(emp => !!emp), take(1))
        .subscribe(emp => {
          if (emp) {
            if (!this.allGroups.includes(emp.group)) {
              this.allGroups.push(emp.group);
            }
            this.filteredGroups = [...this.allGroups];
            this.form.patchValue(emp);
            this.groupSearchControl.setValue(emp.group);
          }
        });
    }
  }

  toggleGroupDropdown() {
    this.isGroupOpen = !this.isGroupOpen;
    if (this.isGroupOpen) {
      this.groupSearchControl.setValue('');
      this.filteredGroups = [...this.allGroups];
    }
  }
  selectGroup(group: string) {
    this.form.get('group')?.setValue(group);
    this.groupSearchControl.setValue(group);
    this.filteredGroups = [...this.allGroups];
    this.isGroupOpen = false;
  }

  birthDateValidator(control: AbstractControl): ValidationErrors | null {
    const today = new Date();
    const birth = new Date(control.value);
    if (birth > today) return { futureDate: true };
    return null;
  }

  onGroupSearch() {
    const search = this.groupSearchControl.value?.toLowerCase() ?? '';
    this.filteredGroups = this.allGroups.filter(g =>
      g.toLowerCase().includes(search)
    );
    this.isGroupOpen = true;
  }

  submit() {
    if (this.form.invalid) return;
    const employee = this.form.value;
    if (this.isEdit && this.usernameParam) {
      this.store.dispatch(EmployeeActions.updateEmployee({
        employee,
        oldUsername: this.usernameParam
      }));
    } else {
      this.store.dispatch(EmployeeActions.addEmployee({ employee }));
    }
    if (!this.form.get('group')?.value) {
      this.form.get('group')?.setValue(this.groupSearchControl.value);
    }
    this.notification.set({ message: this.isEdit ? 'Updated successfully!' : 'Added successfully!', type: 'success' });
    setTimeout(() => this.router.navigate(['/employees']), 500);
  }
  cancel() { this.router.navigate(['/employees']); }
}
