import { Component, forwardRef } from '@angular/core';
import { FormControl, FormGroup, NG_VALUE_ACCESSOR, ReactiveFormsModule } from '@angular/forms';
import { InputForm } from 'ui';

@Component({
  selector: 'app-name-form',
  imports: [InputForm,ReactiveFormsModule],
  templateUrl: './name-form.html',
  styleUrl: './name-form.scss',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => NameForm),
      multi: true,
    }
  ]
})
export class NameForm {

  form = new FormGroup({
    text: new FormControl('')
  })

}
