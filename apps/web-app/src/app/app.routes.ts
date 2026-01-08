import { Routes } from '@angular/router';
import { AuthLayoutComponent } from '../layouts/auth-layout-component/auth-layout-component';
import { MainLayoutComponent } from '../layouts/main-layout-component/main-layout-component';
import { LoginPage } from '../pages/login-page/login-page';
import { RegisterPage } from '../pages/register-page/register-page';
import { HomePage } from '../pages/home-page/home-page';
import { DashboardPage } from '../pages/dashboard-page/dashboard-page';
import { ProfilePage } from '../pages/profile-page/profile-page';

export const routes: Routes = [
  {
    path: 'auth',
    component: AuthLayoutComponent,
    children: [
      { path: 'login', component: LoginPage },
      { path: 'register', component: RegisterPage },
      { path: '', redirectTo: 'login', pathMatch: 'full' },
    ],
  },
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      { path: 'home', component: HomePage },
      { path: 'dashboard', component: DashboardPage },
      { path: 'profile', component: ProfilePage },
      { path: '', redirectTo: 'home', pathMatch: 'full' },
    ],
  },
];
