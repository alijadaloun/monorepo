# **Full Libraries Documentation**
Standalone, Resuable libraries in `libs` directory. Libraries are ready to be consumed as instructed in this documentation for each library.

## To build the libraries, run:
`ng build ui`

---
# *Bottom Sheet Library* in `libs\ui\src\lib\bottom-sheet`
Provide reusable Bottom Sheet component, allowing to inject custom components to it.
## Core Components

### BottomSheetService

The service is responsible for instantiating the bottom sheet container and dynamically injecting the requested component inside it. This allows any feature module to open a bottom sheet without needing to know how it is rendered internally.

#### Methods

- `open<T, D>(component, config?, event?)`  
  Opens a new bottom sheet instance. It dynamically loads the provided component into the bottom sheet container, applies the optional configuration (size, breakpoints, backdrop behavior...), and optionally uses the triggering event to adjust the sheet’s position or animation. It returns a `BottomSheetRef` that allows the caller to interact with the opened bottom sheet.

- `getTopOffsetFromEvent(event?)`  
  Extracts positional information from a user interaction event (such as a mouse click or touch event) and computes the appropriate vertical offset. This allows the bottom sheet to appear in a context-aware position.


### BottomSheetRef

`BottomSheetRef` is a reference object returned by the `open()` method. It lets you control the bottom sheet and listen for dismiss events.

Its methods:

- `afterDismissed$: Observable<T>`  
  Emits when the bottom sheet is dismissed. Use it to receive result data from the sheet (e.g., selection results, confirmation output).

- `event$: Observable<any>`  
  Emits events from the child component while the sheet remains open. This allows real-time communication between the sheet component and the parent without closing the sheet. Child components can inject `BottomSheetRef` and call `emit()` to send data to parent subscribers.

- `emit(data?)`  
  Emits an event to parent subscribers without closing the sheet. This method is called from within the sheet component (after injecting `BottomSheetRef`) to send data or trigger actions in the parent component while keeping the sheet open.

- `dismiss(data?)`  
  Programmatically dismisses the bottom sheet and optionally returns data to subscribers of `afterDismissed$`.

---

### BottomSheetComponent (Wrapper)

A dynamic host container that renders the common bottom sheet UI and loads the requested sheet component inside it.

*Features*
- Creates sheet dynamically
- Injects props
- Displays title
- Drag handle
- Provides `BottomSheetRef` via dependency injection to child components, enabling them to emit events


## BottomSheetConfig Interface
```ts
export interface BottomSheetConfig<T = any> {
  title?: string;
  componentProps?: T;
  breakpoints?: number[];
  initialBreakpoint?: number;
  backdropDismiss?: boolean;
  showBackdrop?: boolean;
  height?: number;
  cssClass?: string | string[];
  topOffset?: number;
}
```
### Features
Dynamic Components
Components are loaded dynamically using ViewContainerRef.

### Flexible Breakpoints
Default breakpoints: [0.5, 0.75, 1]
Breakpoints can also be calculated automatically when opening from a button.

### Position Aware Opening
The sheet can open relative to the button that triggered it, so the button and everything above it will not be covered by the sheet.

## Usage Examples

```typescript
const ref = await this.bottomSheetService.open(MySheet, { title: 'My Sheet' });

ref.afterDismissed$
  .pipe(take(1))
  .subscribe(data => console.log(data));
```

### Event Emission (Real-time Communication)

Child components can inject `BottomSheetRef` and emit events while the sheet stays open. The `BottomSheetComponent` wrapper provides `BottomSheetRef` via dependency injection to all dynamically loaded sheet components.

*In the sheet component (child):*
```typescript
import { Component, inject } from '@angular/core';
import { BottomSheetRef } from 'src/app/services/bottom-sheet.service';

export class MySheetComponent {
  bottomSheetRef = inject(BottomSheetRef);
  
  onActionClick(): void {
    this.bottomSheetRef.emit({ 
      action: 'clicked',
      data: 'some value' 
    });
  }
}
```

*In the parent component:*
```typescript
const ref = await this.bottomSheetService.open(MySheetComponent, {
  title: 'My Sheet'
});

// Listen for events while sheet is open
ref.event$.subscribe((data) => {
  console.log('Event received:', data);
  // Handle the event - sheet remains open
});

// Listen for dismissal
ref.afterDismissed$.subscribe((data) => {
  console.log('Sheet closed with:', data);
});
```

With Props
Props (short for "properties") are data passed from a parent component to a child component. In this bottom sheet system, componentProps in BottomSheetConfig are the data passed to the dynamically loaded sheet component.

Example:
```typescript
this.bottomSheetService.open(LanguageSheet, {
  title: 'Select Language',
  componentProps: { selectedLanguage: 'en' }
});
```
When the bottom sheet is opened, the selectedLanguage value is passed as a property to the LanguageSheetComponent. This allows the component to immediately reflect the current application state. The sheet can display the currently selected language.

### Benefits

Separation of concerns: Parent controls data; child handles UI

Reusability: Same sheet component can work with different data configurations

---
# *Input Form Library* in `libs\ui\src\lib\input-form` 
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
## Full consumption of the ui InputForm Library in a Login page:

<form  [formGroup]="form"  >
        <h1>Name:</h1>
        <app-name-form></app-name-form>
        <h1>Phone#:</h1>
        <app-phone-form></app-phone-form>
        <h1>Password:</h1>
        <app-password-form></app-password-form>
        <button class="btn-primary" (click)="onSubmit()" >Sign In</button>
        
      </form>
---
# *Button Library* in `libs\ui\src\lib\button`

The Button is developed to allow for reusable and standalone buttons; The Button component allow children components to specify directives such as:
- disabled
- icon
- type

Each one have a seperate funciton:


## disabled:

This directive is used to indicate if the button is disabled or not.

```ts
@Input() disabled: boolean
````

As an example if we want to disable the submit button in `LoginForm` component:

```html
<lib-button 
  [disabled]="true">
  Sign In
</lib-button>
```

This will prevent the user from clicking the button and stop the event from being triggered.

## icon:

This directive is used to display an icon inside the button.

```ts
@Input() icon: string
```

As an example if we want to show a login icon in the `LoginForm` component:

```html
<lib-button 
  icon="login">
  Sign In
</lib-button>
```

This will render the icon before the button text using Angular Material `mat-icon`.

## type:

This directive is used to specify the button behavior.

```ts
@Input() type: 'button' | 'submit' | 'reset'
```

As an example if we want the button to submit a form in `RegisterForm` component:

```html
<lib-button 
  type="submit">
  Register
</lib-button>
```

This allow the button to trigger the form submission when clicked.


## Full consumption of the ui Button Library in a Login page:

```html
<form [formGroup]="form">

  <h1>Name:</h1>
  <app-name-form></app-name-form>

  <h1>Password:</h1>
  <app-password-form></app-password-form>

  <lib-button
    [disabled]="false"
    type="submit"
    (click)="onSubmit()">
    Sign In
  </lib-button>

</form>
```

---
# *Text Area Form Library* in `libs\ui\src\lib\text-area-form`

The TextareaForm is developed to allow for reusable and standalone textarea inputs; The TextareaForm component allow children components to specify directives such as:
- placeholder
- maxLength
- required
- errorMessage
- textareaId

Each one have a seperate funciton:


## placeholder:

This directive is used to show grey helper text inside the textarea field.

```ts
@Input() placeholder: string
````

As an example in `ContactForm` component:

```html
<lib-textarea-form 
  placeholder="Enter your message">
</lib-textarea-form>
```

This will show a hint inside the textarea field to guide the user on what data should be entered.


## maxLength:

This directive is used to limit the number of characters the user can enter.

```ts
@Input() maxLength?: number
```

As an example in `FeedbackForm` component:

```html
<lib-textarea-form 
  [maxLength]="500">
</lib-textarea-form>
```

This will restrict the number of characters and display a live character counter under the textarea.


## required:

This directive is used to indicate if the textarea field is required or not.

```ts
@Input() required: boolean
```

As an example if we want to make the message field required in `SupportForm` component:

```html
<lib-textarea-form 
  required>
</lib-textarea-form>
```

This will mark the field as required and apply accessibility validation rules.


## errorMessage:

This directive is used to display error messages related to validation.

```ts
@Input() errorMessage: string
```

As an example if the message field is invalid in `ContactForm` component:

```html
<lib-textarea-form 
  [errorMessage]="messageInvalid ? 'Message is required' : ''">
</lib-textarea-form>
```

This will display the error message under the textarea field only when the condition is met.


## textareaId:

This directive allow binding between external label and textarea field.

```ts
@Input() textareaId: string
```

As an example in `ProfileForm` component:

```html
<label for="bio">Bio</label>

<lib-textarea-form 
  textareaId="bio">
</lib-textarea-form>
```

This allow clicking the label to focus the textarea field and improve accessibility.


## Full consumption of the ui TextareaForm Library in a Contact page:

```html
<form [formGroup]="form">

  <h1>Message:</h1>

  <lib-textarea-form
    placeholder="Enter your message"
    [maxLength]="500"
    [errorMessage]="messageInvalid ? 'Message is required' : ''">
  </lib-textarea-form>

  <lib-button type="submit">
    Send Message
  </lib-button>

</form>
```







