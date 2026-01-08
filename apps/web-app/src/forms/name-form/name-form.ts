import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { InputForm } from 'ui';

@Component({
  selector: 'app-name-form',
  imports: [InputForm,ReactiveFormsModule],
  templateUrl: './name-form.html',
  styleUrl: './name-form.scss',
})
export class NameForm {

  form = new FormGroup({
    text: new FormControl('')
  })

}
