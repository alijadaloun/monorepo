import { Component, OnInit, AfterViewInit, ViewChild, ViewContainerRef, ComponentRef, Input, inject, Injector } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { BottomSheetConfig } from './bottom-sheet-config';
import { Type } from '@angular/core';
import { BottomSheetRef } from './bottom-sheet.service';

/**
 * Wrapper component that hosts dynamically loaded bottom sheet content
 */
@Component({
  selector: 'app-bottom-sheet',
  standalone: true,
  imports: [CommonModule, IonicModule],
  templateUrl: './bottom-sheet.component.html',
  styleUrl: './bottom-sheet.component.scss'
})
export class BottomSheetComponent implements AfterViewInit {
  @ViewChild('contentContainer', { read: ViewContainerRef }) contentContainer!: ViewContainerRef;
  
  @Input() component!: Type<any>;
  @Input() config: BottomSheetConfig = {};
  @Input() bottomSheetRef!: BottomSheetRef;
  private injector = inject(Injector);
  private componentRef: ComponentRef<any> | null = null;

  
  ngAfterViewInit(): void {
    console.log('[BottomSheetComponent] ngAfterViewInit - creating dynamic component');
    this.createDynamicComponent();
  }
  
  private createDynamicComponent(): void {
    if (!this.component || !this.contentContainer) {
      console.error('[BottomSheetComponent] Missing component or contentContainer');
      return;
    }
    const customInjector = Injector.create({
      providers: [
        { provide: BottomSheetRef, useValue: this.bottomSheetRef }
      ],
      parent: this.injector
    });

      this.componentRef = this.contentContainer.createComponent(this.component, {
        injector: customInjector
      });
      
      // Assign component props if provided
      if (this.config.componentProps) {
        Object.assign(this.componentRef.instance, this.config.componentProps);
      }
      
  }
  get title(): string {
    return this.config.title || '';
  }
}

