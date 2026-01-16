import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from '../../components/header/header.component';
import { SidebarComponent } from '../../components/sidebar/sidebar.component';
import { Store } from '@ngrx/store';
import { selectUser } from '../../store/auth';
import * as AuthActions from '../../store/auth';
import { AsyncPipe } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-main-layout',
  imports: [RouterOutlet, HeaderComponent, SidebarComponent, AsyncPipe],
  templateUrl: './main-layout.component.html',
  styleUrl: './main-layout.component.css',
})
export class MainLayoutComponent {
  private store = inject(Store);

  user$ = this.store.select(selectUser);
  sidebarOpen = false;

  onLogout() {
    this.store.dispatch(AuthActions.logout());
  }
}
