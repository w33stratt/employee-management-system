import { CommonModule } from '@angular/common';
import { Component, Input, Output, EventEmitter, TemplateRef, signal, OnChanges, SimpleChanges } from '@angular/core';
import { TableColumn, TableSearch } from './custom-table.types';

@Component({
  standalone: true,
  selector: 'app-custom-table',
  imports: [CommonModule],
  templateUrl: './custom-table.component.html',
})
export class CustomTableComponent implements OnChanges {
  @Input({ required: true }) data: any[] = [];
  @Input({ required: true }) columns: TableColumn[] = [];
  @Input() searches: TableSearch[] = [];
  @Input() pageSizeOptions = [10, 25, 50];
  @Input() totalPages = 1;
  @Input() totalData = 0;
  @Input() actionTemplate!: TemplateRef<any>;
  @Input() searchValuesFromStore: Record<string, string> = {};

  page = signal(1);
  pageSize = signal(this.pageSizeOptions[0]);
  sortKey = signal<string | null>(null);
  sortDir = signal<'asc' | 'desc'>('asc');

  @Output() pageChange = new EventEmitter<number>();
  @Output() pageSizeChange = new EventEmitter<number>();
  @Output() sortChange = new EventEmitter<{ key: string; dir: 'asc' | 'desc' }>();
  @Output() searchChange = new EventEmitter<Record<string, string>>();

  searchValues: Record<string, string> = {};

  ngOnChanges(changes: SimpleChanges) {
    if (changes['searchValuesFromStore']) {
      this.searchValues = { ...this.searchValuesFromStore };
    }
  }

  sort(col: TableColumn, dir: 'asc' | 'desc') {
    if (!col.sortable) return;
    this.sortKey.set(col.key);
    this.sortDir.set(dir);
    this.sortChange.emit({ key: col.key, dir });
  }

  get displayPages(): (number | string)[] {
    const total = this.totalPages;
    const current = this.page();
    const delta = 2;
    const pages: (number | string)[] = [];

    if (total <= 7) {
      for (let i = 1; i <= total; i++) pages.push(i);
      return pages;
    }

    let left = current - delta;
    let right = current + delta;

    if (left < 2) { right += 2 - left; left = 2; }
    if (right > total - 1) { left -= right - (total - 1); right = total - 1; }
    left = Math.max(left, 2);
    right = Math.min(right, total - 1);

    pages.push(1);
    if (left > 2) pages.push('...');
    for (let i = left; i <= right; i++) pages.push(i);
    if (right < total - 1) pages.push('...');
    pages.push(total);
    return pages;
  }

  onInputChange(key: string, value: string) {
    if (value?.trim()) this.searchValues[key] = value.trim();
    else delete this.searchValues[key];
  }

  searchAll() {
    this.page.set(1);
    this.searchChange.emit({ ...this.searchValues });
  }

  goTo(p: number) {
    if (p < 1 || p > this.totalPages) return;
    this.page.set(p);
    this.pageChange.emit(p);
  }

  prev() { if (this.page() > 1) this.goTo(this.page() - 1); }

  next() { if (this.page() < this.totalPages) this.goTo(this.page() + 1); }

  changePageSize(size: number) {
    this.pageSize.set(size);
    this.page.set(1);
    this.pageSizeChange.emit(size);
  }
}
