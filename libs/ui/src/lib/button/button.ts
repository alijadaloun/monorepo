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
      [ngClass]="['btn']"
      (click)="handleClick($event)">
      <mat-icon *ngIf="icon">{{ icon }}</mat-icon>
      <ng-content></ng-content>
    </button>
  `
})
export class Button {

  @Input() disabled = false;
  @Input() icon = '';
  @Input() type: 'button' | 'submit' | 'reset' = 'button';

  handleClick(event: Event) {
    if (this.disabled) {
      event.preventDefault();
      event.stopPropagation();
    }
  }

}
