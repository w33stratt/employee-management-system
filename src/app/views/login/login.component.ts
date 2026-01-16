import { Component, inject, signal, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import * as AuthActions from '../../store/auth';
import { selectAuthError, selectUser } from '../../store/auth';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './login.component.html',
})
export class LoginComponent implements OnInit {
  private fb = inject(FormBuilder);
  private store = inject(Store);
  private router = inject(Router);

  notification = signal<{ message: string; type: 'success' | 'error' } | null>(null);

  form = this.fb.nonNullable.group({
    username: ['', Validators.required],
    password: ['', Validators.required],
  });

  ngOnInit() {
    this.store.select(selectAuthError).subscribe(error => {
      if (error) {
        this.notification.set({ message: error, type: 'error' });
        setTimeout(() => this.notification.set(null), 3000);
      }
    });

    this.store.select(selectUser).subscribe(user => {
      if (user) {
        this.notification.set({
          message: `Login berhasil. Selamat datang ${user.username}`,
          type: 'success'
        });
        setTimeout(() => this.router.navigate(['/employees']), 800);
      }
    });
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.notification.set({
        message: 'Username dan password wajib diisi',
        type: 'error'
      });
      return;
    }
    this.store.dispatch(
      AuthActions.loginRequest(this.form.getRawValue())
    );
  }
}
