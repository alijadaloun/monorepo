import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'lib-button',
  standalone: true,
  imports:[MatIcon, CommonModule],
  template: `
    <button
      [type]="type"
      [disabled]="disabled"
      (click)="handleClick($event)">

      <mat-icon *ngIf="icon && !loading">{{ icon }}</mat-icon>

      <span *ngIf="!loading">
        <ng-content></ng-content>
      </span>

      <span *ngIf="loading" class="spinner"></span>
    </button>
  `,
  styles:`

  
  `
})
export class Button {

  @Input() variant: 'primary' | 'secondary' | 'danger' | 'ghost' = 'primary';
  @Input() size: 'sm' | 'md' | 'lg' = 'md';
  @Input() disabled = false;
  @Input() loading = false;
  @Input() icon = '';
  @Input() type: 'button' | 'submit' | 'reset' = 'button';

  handleClick(event: Event) {
    if (this.loading || this.disabled) {
      event.preventDefault();
      event.stopPropagation();
    }
  }

}
