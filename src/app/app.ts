import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { InvoiceDebtorSelection } from './invoice-debtor-selection/invoice-debtor-selection';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, InvoiceDebtorSelection],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('invoice-module');
}
