# To build the libraries, run
`ng build ui`

# *InputForm Library*
The InputForm is developed to allow for reusable and standalone input forms; The InputForm component allow children components to specify directives such as:
- type
- required
- inputClass
- errorMessage
- inputId
- placeholder
Each one have a seperate funciton:
## type:

We can do one of these form types :

```ts
@Input() type: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url'
```
As an example lets take password form. In the `PasswordForm` component that will reuse `InputForm`, we should inject type as:

<lib-input-form 
type="password"
></lib-input-form>

## required:

This directive is used to indicate if the input field is required or not.

```ts
@Input() required: boolean
```

As an example if we want to make email field required in `RegisterForm` component, we should inject required as:

```html
<lib-input-form 
  type="email"
  required>
</lib-input-form>
```

This will mark the field as required and apply accessibility attribute `aria-required="true"`.


## inputClass:

This directive allow the parent component to inject custom css classes into the input element.

```ts
@Input() inputClass: string
```

As an example if we want to style the input inside `LoginForm` component:

```html
<lib-input-form 
  inputClass="primary-input large-input">
</lib-input-form>
```

This allow full control of styling without modifying the InputForm component.


## errorMessage:

This directive is used to display error messages related to validation.

```ts
@Input() errorMessage: string
```
 
As an example if the email field is invalid in `RegisterForm` component:

```html
<lib-input-form 
  type="email"
  [errorMessage]="emailInvalid ? 'Invalid email address' : ''">
</lib-input-form>
```

This will display the error message under the input field only when the condition is met.



## inputId:

This directive allow binding between external label and input field.

```ts
@Input() inputId: string
```

As an example in `ProfileForm` component:

```html
<label for="username">Username</label>

<lib-input-form 
  inputId="username">
</lib-input-form>
```

This allow clicking the label to focus the input field and improve accessibility.



## placeholder:

This directive is used to show grey helper text inside the input field.

```ts
@Input() placeholder: string
```

As an example in `ContactForm` component:

```html
<lib-input-form 
  placeholder="Enter your phone number">
</lib-input-form>
```

This will show a hint inside the input field to guide the user on what data should be entered.
# Full consumption of the ui InputForm Library in a Login page:

<form  [formGroup]="form"  >
        <h1>Name:</h1>
        <app-name-form></app-name-form>
        <h1>Phone#:</h1>
        <app-phone-form></app-phone-form>
        <h1>Password:</h1>
        <app-password-form></app-password-form>
        <button class="btn-primary" (click)="onSubmit()" >Sign In</button>
        
      </form>






