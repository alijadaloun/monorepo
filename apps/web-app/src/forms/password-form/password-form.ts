import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { InputForm } from 'ui';

@Component({
  selector: 'app-password-form',
  imports: [InputForm, ReactiveFormsModule],
  template: 
  `
  <form [formGroup]="form">
      <lib-input-form 
      formControlName="password"
      
      type="password"
      [required]=true
      inputClass="input-primary"
      placeholder="Enter your password"
      [errorMessage]="getPasswordErrorMessage()"

      ></lib-input-form>
</form>

  `
})
export class PasswordForm {
  form = new FormGroup({
    password: new FormControl(null,[
      Validators.required,
      Validators.minLength(10)
    ])
  });
  getPasswordErrorMessage(): string {
    const control = this.form.get('password');
    if (control?.hasError('required') && control.touched) {
      return 'Password is required';
    }
    if (control?.hasError('minlength') && control.touched) {
      return `Password must be at least ${control.errors?.['minlength'].requiredLength} characters`;
    }
    return '';
  }


}
