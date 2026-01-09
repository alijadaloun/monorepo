import { Component, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-breadcrumbs-component',
  imports: [CommonModule],
  templateUrl: './breadcrumbs-component.html',
  styleUrl: './breadcrumbs-component.scss',
})
export class BreadcrumbsComponent implements OnInit {
  breadcrumbs: string[] = ['Home'];

  constructor(private router: Router) {}

  ngOnInit() {
    this.updateBreadcrumbs(this.router.url);
    
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: any) => {
        this.updateBreadcrumbs(event.urlAfterRedirects);
      });
  }

  private updateBreadcrumbs(url: string): void {
    const parts = url.split('/').filter(part => part);
    this.breadcrumbs = ['Home'];
    
    if (parts.length > 0) {
      const page = parts[parts.length - 1];
      this.breadcrumbs.push(this.capitalizeFirst(page));
    }
  }

  private capitalizeFirst(str: string): string {
    return str.charAt(0).toUpperCase() + str.slice(1);
  }
}
