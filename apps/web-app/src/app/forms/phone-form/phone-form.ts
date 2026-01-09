import { Component, forwardRef } from '@angular/core';
import { FormControl, FormGroup, NG_VALUE_ACCESSOR, ReactiveFormsModule } from '@angular/forms';
import {InputForm} from 'ui';
@Component({
  selector: 'app-phone-form',
  imports: [InputForm, ReactiveFormsModule],
  templateUrl: './phone-form.html',
  styleUrl: './phone-form.scss',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => PhoneForm),
      multi: true,
    }
  ]
})
export class PhoneForm {
}
