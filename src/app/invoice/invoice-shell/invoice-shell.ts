import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProgressBar } from '../../progress-bar/progress-bar';
import { ClientSelection } from '../client-selection/client-selection';
import { LineItems } from '../line-items/line-items';
import { Confirm } from '../confirm/confirm';
import { Invoice } from '../invoice';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-invoice-shell',
  standalone: true,
  imports: [CommonModule, ProgressBar, ClientSelection, LineItems, Confirm, MatButtonModule],
  templateUrl: './invoice-shell.html',
  styleUrl: './invoice-shell.css',
})
export class InvoiceShell {
  currentStep = 1;

  constructor(public invoice: Invoice) {}

  nextStep() {
    if (this.currentStep < 3) this.currentStep++;
  }

  previousStep() {
    if (this.currentStep > 1) this.currentStep--;
  }

  saveInvoice() {
    console.log('Saving Invoice:', this.invoice.invoiceData);
    this.invoice.reset();
    this.currentStep = 1;
  }
}
