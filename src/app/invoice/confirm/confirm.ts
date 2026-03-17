import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { Invoice, LineItem } from '../invoice';

@Component({
  selector: 'app-confirm',
  standalone: true,
  imports: [CommonModule, MatTableModule],
  templateUrl: './confirm.html',
  styleUrl: './confirm.css',
})
export class Confirm {
  invoice = inject(Invoice);

  displayedColumns = ['stockcode', 'description', 'quantity', 'unitPrice', 'lineTotal'];

  lineTotal(item: LineItem): number {
    return item.quantity * item.unitPrice;
  }

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-ZA', {
      style: 'currency',
      currency: 'ZAR',
    }).format(amount);
  }

  formatDate(date: Date): string {
    return new Intl.DateTimeFormat('en-ZA', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(date);
  }
}
