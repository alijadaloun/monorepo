import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { PhoneForm } from '../../forms/phone-form/phone-form';
import { NameForm } from '../../forms/name-form/name-form';
import { PasswordForm } from "../../forms/password-form/password-form";
import { Button } from 'ui';
@Component({
  selector: 'app-login-page',
  imports: [CommonModule, ReactiveFormsModule, PhoneForm, 
    NameForm, PasswordForm, Button],
  templateUrl: './login-page.html',
  styleUrl: './login-page.scss',
})
export class LoginPage {
  constructor(private router: Router){}
  title = 'Login Page';
    email = 'ali@gmail';
  password = 'ggg1234';
  authenticated=false;
  form = new FormGroup ({
    name : new FormControl('name'),
    password: new FormControl('password'),
    phone: new FormControl('phone here')
    
  });
  onSubmit(){
    console.log(this.authenticated);
    if(this.form.value.name==this.email && this.form.value.password==this.password && this.form.dirty){
      this.authenticated=true;
      this.form.reset({
        name: 'enter email',
        password: 'th'
      });
       this.router.navigateByUrl('/home')
    console.log(this.authenticated);
    }

    
  }
  
}

