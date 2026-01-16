import { Component, EventEmitter, Input, Output, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { User } from '../../store/auth';

@Component({
  standalone: true,
  selector: 'app-header',
  imports: [CommonModule],
  templateUrl: './header.component.html',
})
export class HeaderComponent {
  @Input() user: User | null = null;
  @Output() logout = new EventEmitter<void>();

  isOpen = false;

  toggle() {
    this.isOpen = !this.isOpen;
  }

  onLogout() {
    this.isOpen = false;
    this.logout.emit();
  }

  @HostListener('document:click', ['$event'])
  onClickOutside(event: MouseEvent) {
    const target = event.target as HTMLElement;
    if (!target.closest('.account-menu')) {
      this.isOpen = false;
    }
  }
}
