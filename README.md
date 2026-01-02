# Monorepo architecture
## This project follows the monorepo Architecture with two directories :***apps*** and ***libs***:

## **apps**:
Contains the runnable applicaitons
to generate an application: go to the apps directory in the cmd, then type:
`ng g application app-name`
This will create an application having a `tsconfig.app.json` & `tsconfig.spec.json` files

When generating an aplicaiton using `ng g application app-name`, angular automatically edits the root tsconfig.json file specifically the `"references":{}` field. This field have reference for all tsconfig files of the apps in our project.

### *In angular.json:*
In angular.json, under the `"projects":{}` field, when typing `ng g application app-name`, angular automatically adds the application to the projects field, specifying the project type, root, source root, commands to run the project, and other useful metadata.

## **libs:**
to generate a library: `ng g lib library-name`
to getthe library in libs directory, the `"newProjectRoot":"apps"` in angular.json file should be changed to libs instead of apps. Since this is the default folder where generation takes place.

A library have two directories, *ui* and *shared*:

### **ui:**
This library contain purely reusable components, no api calls, no specfic components.
An example is a button. The button is reusable through the whole application; and following the monorepo architecture, the best-practice is to place it in the ui directory in libs, in the following structure:

```ts

libs/
└── ui/
    ├── src/
    │   ├── lib/
    │   │   └── button/
    │   │       ├── button.component.ts
    │   │       ├── button.component.html
    │   │       └── button.component.scss
    │   └── index.ts
    └── tsconfig.json

```
In our case the bottom sheet is made reusable and placed inside *ui*.
### libs:
This library contain shared business logic and utilities, not UI-related.
An example is: API services, date utilities, models, and validators.

## Execution:
To execute, run: `ng serve app-name`


## Execution of mobile-app on phone, run:
```bash
npm install @capacitor/core @capacitor/cli
npm install @capacitor/android @capacitor/ios
```
Initialize capacitor:
`npx cap init`
Build the app:
`ng build mobile-app`
Add platforms (Android/ IOS):
```bash
npx cap add android
npx cap add ios
```
Sync capacitor:
`npx cap sync`
Run on emulator:
`npx cap run android`



