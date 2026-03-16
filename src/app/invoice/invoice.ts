import { Injectable } from '@angular/core';

export interface Client {
  id: number;
  name: string;
  email: string;
  address: string;
}

export interface LineItem {
  stockcode: string;
  description: string;
  quantity: number;
  unitPrice: number;
}

export interface InvoiceData {
  client: Client | null;
  lineItems: LineItem[];
  invoiceDate: Date;
  invoiceNumber: string;
}

@Injectable({
  providedIn: 'root',
})
export class Invoice {
  invoiceData: InvoiceData = {
    client: null,
    lineItems: [],
    invoiceDate: new Date(),
    invoiceNumber: '',
  };

  // Client
  setClient(client: Client) {
    this.invoiceData.client = client;
  }

  // Line Items
  addLineItem(item: LineItem) {
    this.invoiceData.lineItems = [...this.invoiceData.lineItems, item];
  }

  removeLineItem(index: number) {
    this.invoiceData.lineItems = this.invoiceData.lineItems.filter((_, i) => i !== index);
  }

  // Calculations
  get subTotal(): number {
    return this.invoiceData.lineItems.reduce(
      (sum, item) => sum + item.quantity * item.unitPrice,
      0,
    );
  }

  get vatAmount(): number {
    return this.subTotal * 0.15;
  }

  get totalIncVat(): number {
    return this.subTotal + this.vatAmount; // ✅ fixed!
  }

  // Reset
  reset() {
    this.invoiceData = {
      client: null,
      lineItems: [],
      invoiceDate: new Date(),
      invoiceNumber: '',
    };
  }
}
