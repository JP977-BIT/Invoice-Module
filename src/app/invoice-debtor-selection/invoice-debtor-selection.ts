import { Component } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { MatStepperModule } from '@angular/material/stepper';
import { MatButtonModule } from '@angular/material/button';
import { ProgressBar } from '../progress-bar/progress-bar';

@Component({
  selector: 'app-invoice-debtor-selection',
  imports: [RouterOutlet, ProgressBar],
  templateUrl: './invoice-debtor-selection.html',
  styleUrl: './invoice-debtor-selection.css',
})
export class InvoiceDebtorSelection {
  step = 1;
}
