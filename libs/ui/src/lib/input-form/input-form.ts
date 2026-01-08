import { CommonModule } from '@angular/common';
import { Component, forwardRef, Input } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'lib-input-form',
  imports: [ReactiveFormsModule, CommonModule],
  template: `
      <input 
        [id]="inputId"
        [type]="type"
        [class]="inputClass"
        [value]="value"
        [disabled]="isDisabled"
        [placeholder]="placeholder"
        (input)="onInput($event)"
        (blur)="onBlur()"
        [attr.aria-required]="required"
        >
        <span *ngIf="errorMessage" class="error-message">{{ errorMessage }}</span>
        <span *ngIf="hint" class="hint">{{ hint }}</span>
  
  `,
  providers:[
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => InputForm),
      multi: true
    }
  ]
})
export class InputForm implements ControlValueAccessor {
  private static nextId = 0;

ngOnInit() {
  if (!this.inputId) {
    this.inputId = `lib-input-${InputForm.nextId++}`;
  }
}
  @Input() type: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url' = 'text';
  @Input() required = false;
  @Input() inputClass = '';
  @Input() errorMessage = '';
  @Input() hint = '';
  @Input() inputId = '';
  @Input() placeholder = '';
  
  value = '';
  isDisabled = false;
  private onChange = (value: any) => {};
  private onTouched = () => {};

  onInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.value = target.value;
    this.onChange(this.value);
  }

  onBlur(): void {
    this.onTouched();
  }

  // ControlValueAccessor Methods
  writeValue(value: any): void {
    this.value = value ?? '';
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.isDisabled = isDisabled;
  }

}
