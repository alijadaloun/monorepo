import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import {InputForm} from 'ui';
@Component({
  selector: 'app-phone-form',
  imports: [InputForm, ReactiveFormsModule],
  templateUrl: './phone-form.html',
  styleUrl: './phone-form.scss',
})
export class PhoneForm {
  
  form = new FormGroup({
    phone: new FormControl(null)
  })


}
