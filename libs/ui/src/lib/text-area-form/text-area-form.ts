import { CommonModule } from '@angular/common';
import { Component, ElementRef, Input, ViewChild } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'lib-textarea-form',
  standalone: true,
  imports: [CommonModule],
  template: `
    <textarea
      #textarea
      [id]="textareaId"
      [value]="value"
      [disabled]="disabled"
      [placeholder]="placeholder"
      [attr.maxlength]="maxLength ?? null"
      (input)="handleInput($event)"
      (blur)="onTouched()"
    ></textarea>

    <div *ngIf="maxLength" class="char-counter">
      {{ value.length }} / {{ maxLength }}
    </div>

    <span *ngIf="errorMessage" class="error-message">{{ errorMessage }}</span>
  `,
   styles: `
   textarea {
     resize: both;
     max-width: 100% !important;
     box-sizing: border-box;
   }

   .char-counter {
     text-align: right;
     font-size: 0.875rem;
     color: #666;
     margin-top: 0.25rem;
   }

   .error-message {
     display: block;
     color: #dc3545;
     font-size: 0.875rem;
     margin-top: 0.25rem;
   }
 `,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: TextareaForm,
      multi: true
    }
  ]
})
export class TextareaForm implements ControlValueAccessor {

  private static id = 0;

  @ViewChild('textarea', { static: true }) textarea!: ElementRef<HTMLTextAreaElement>;

  @Input() placeholder = '';
  @Input() maxLength?: number;
  @Input() required = false;
  @Input() errorMessage = '';
  @Input() textareaId = `lib-textarea-${TextareaForm.id++}`;

  value = '';
  disabled = false;

  protected onChange: (value: string) => void = () => {};
  protected onTouched: () => void = () => {};

  handleInput(event: Event): void {
    const val = (event.target as HTMLTextAreaElement).value;
    this.value = val;
    this.autoResize();
    this.onChange(val);
  }

  writeValue(value: string | null): void {
    this.value = value ?? '';
    this.autoResize();
  }

  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(disabled: boolean): void {
    this.disabled = disabled;
  }

  private autoResize(): void {
    const el = this.textarea.nativeElement;
    el.style.height = 'auto';
    el.style.height = `${el.scrollHeight}px`;
  }
}
