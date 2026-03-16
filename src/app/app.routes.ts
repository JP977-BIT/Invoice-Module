import { Routes } from '@angular/router';
import { InvoiceDebtorSelection } from './invoice-debtor-selection/invoice-debtor-selection';
import { InvoiceShell } from './invoice/invoice-shell/invoice-shell';

export const routes: Routes = [
  { path: 'invoice', component: InvoiceShell },
  { path: '', redirectTo: 'invoice', pathMatch: 'full' },
];
