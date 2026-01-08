import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './header-component/header-component';
import { SidebarComponent } from './sidebar-component/sidebar-component';
import { BreadcrumbsComponent } from './breadcrumbs-component/breadcrumbs-component';

@Component({
  selector: 'app-main-layout-component',
  imports: [RouterOutlet, HeaderComponent, SidebarComponent, BreadcrumbsComponent],
  templateUrl: './main-layout-component.html',
  styleUrl: './main-layout-component.scss',
})
export class MainLayoutComponent {

}
