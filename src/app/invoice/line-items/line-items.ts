/*import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatListModule } from '@angular/material/list';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { Invoice, LineItem } from '../invoice';
import { MatTooltipModule } from '@angular/material/tooltip';

interface StockItem {
  stockCode: string;
  description: string;
  unitPrice: number;
}
@Component({
  selector: 'app-line-items',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatListModule,
    MatInputModule,
    MatFormFieldModule,
    MatTableModule,
    MatIconModule,
    MatButtonModule,
    MatTooltipModule,
  ],
  templateUrl: './line-items.html',
  styleUrl: './line-items.css',
})
export class LineItems {
  invoice = inject(Invoice);

  searchTerm = '';
  selectedQuantity = 1;

  //The columns the Table will display
  displayedColumns = ['stockCode', 'description', 'quantity', 'unitPrice', 'lineTotal', 'remove'];

  //Mock stock data - replace later with API data
  allStock: StockItem[] = [
    { stockCode: 'STK001', description: 'Office Chair', unitPrice: 1299.99 },
    { stockCode: 'STK002', description: 'Standing Desk', unitPrice: 3499.0 },
    { stockCode: 'STK003', description: 'Wireless Keyboard', unitPrice: 549.0 },
    { stockCode: 'STK004', description: 'Wireless Mouse', unitPrice: 349.0 },
    { stockCode: 'STK005', description: 'Monitor 27"', unitPrice: 4999.0 },
    { stockCode: 'STK006', description: 'Laptop Stand', unitPrice: 299.0 },
    { stockCode: 'STK007', description: 'USB-C Hub', unitPrice: 799.0 },
    { stockCode: 'STK008', description: 'Webcam HD', unitPrice: 1199.0 },
  ];

  // Filters the stock list as the user types
  get filteredStock(): StockItem[] {
    if (!this.searchTerm.trim()) return this.allStock;
    const term = this.searchTerm.toLowerCase();
    return this.allStock.filter(
      (item) =>
        item.description.toLowerCase().includes(term) ||
        item.stockCode.toLowerCase().includes(term),
    );
  }

  // Adds a stock item to the invoice
  addItem(stock: StockItem) {
    // Check if this stock item is already in the list
    const existing = this.invoice.invoiceData.lineItems.find(
      (i) => i.stockcode === stock.stockCode,
    );

    if (existing) {
      // If it's already there, just bump the quantity
      existing.quantity += this.selectedQuantity;
    } else {
      // Otherwise add it as a new line item
      const newItem: LineItem = {
        stockcode: stock.stockCode,
        description: stock.description,
        quantity: this.selectedQuantity,
        unitPrice: stock.unitPrice,
      };
      this.invoice.addLineItem(newItem);
    }

    // Reset quantity back to 1 after adding
    this.selectedQuantity = 1;
  }

  removeItem(index: number) {
    this.invoice.removeLineItem(index);
  }

  lineTotal(item: LineItem): number {
    return item.quantity * item.unitPrice;
  }

  // Helper to format numbers as ZAR currency
  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-ZA', {
      style: 'currency',
      currency: 'ZAR',
    }).format(amount);
  }
}
  */

import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Invoice, LineItem } from '../invoice';

interface StockItem {
  stockCode: string;
  description: string;
  unitPrice: number;
}

@Component({
  selector: 'app-line-items',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatInputModule,
    MatFormFieldModule,
    MatTableModule,
    MatIconModule,
    MatButtonModule,
    MatTooltipModule,
  ],
  templateUrl: './line-items.html',
  styleUrl: './line-items.css',
})
export class LineItems {
  invoice = inject(Invoice);
  searchTerm = '';

  displayedColumns = ['stockCode', 'description', 'quantity', 'unitPrice', 'lineTotal', 'remove'];

  allStock: StockItem[] = [
    { stockCode: 'STK001', description: 'Office Chair', unitPrice: 1299.99 },
    { stockCode: 'STK002', description: 'Standing Desk', unitPrice: 3499.0 },
    { stockCode: 'STK003', description: 'Wireless Keyboard', unitPrice: 549.0 },
    { stockCode: 'STK004', description: 'Wireless Mouse', unitPrice: 349.0 },
    { stockCode: 'STK005', description: 'Monitor 27"', unitPrice: 4999.0 },
    { stockCode: 'STK006', description: 'Laptop Stand', unitPrice: 299.0 },
    { stockCode: 'STK007', description: 'USB-C Hub', unitPrice: 799.0 },
    { stockCode: 'STK008', description: 'Webcam HD', unitPrice: 1199.0 },
  ];

  get filteredStock(): StockItem[] {
    if (!this.searchTerm.trim()) return this.allStock;
    const term = this.searchTerm.toLowerCase();
    return this.allStock.filter(
      (item) =>
        item.description.toLowerCase().includes(term) ||
        item.stockCode.toLowerCase().includes(term),
    );
  }

  addItem(stock: StockItem) {
    const existing = this.invoice.invoiceData.lineItems.find(
      (i) => i.stockcode.toLowerCase() === stock.stockCode.toLowerCase(),
    );

    if (existing) {
      existing.quantity += 1;
    } else {
      const newItem: LineItem = {
        stockcode: stock.stockCode,
        description: stock.description,
        quantity: 1,
        unitPrice: stock.unitPrice,
      };
      this.invoice.addLineItem(newItem);
    }
  }

  updateQuantity(item: LineItem, event: Event) {
    const input = event.target as HTMLInputElement;
    const value = Number(input.value);
    // Never let quantity drop below 1
    item.quantity = value < 1 ? 1 : value;
  }

  removeItem(index: number) {
    this.invoice.removeLineItem(index);
  }

  lineTotal(item: LineItem): number {
    return item.quantity * item.unitPrice;
  }

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-ZA', {
      style: 'currency',
      currency: 'ZAR',
    }).format(amount);
  }
}
