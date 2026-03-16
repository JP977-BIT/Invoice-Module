import { Component, Input } from '@angular/core';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-progress-bar',
  standalone: true,
  imports: [MatProgressBarModule, CommonModule],
  templateUrl: './progress-bar.html',
  styleUrl: './progress-bar.css',
})
export class ProgressBar {
  @Input() currentStep: number = 1;

  readonly totalSteps: number = 3;

  readonly steps = [
    { label: 'Step1', description: 'Basic Info' },
    { label: 'Step2', description: 'Details' },
    { label: 'Step3', description: 'Confirm' },
  ];

  get progressValue(): number {
    return ((this.currentStep - 1) / (this.totalSteps - 1)) * 100;
  }
}
