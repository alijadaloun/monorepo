import { Component } from '@angular/core';
import { CommonModule, NgIf } from '@angular/common';
import { IonButton, IonIcon, IonContent } from '@ionic/angular/standalone';
import { BottomSheetService } from 'ui';
import { LanguageSheetComponent, Language } from '../sheets/language-sheet/language-sheet.component';
import { NationalitySheetComponent, Nationality } from '../sheets/nationality-sheet/nationality-sheet.component';
import { BusinessTypeSheetComponent, BusinessType } from '../sheets/business-type-sheet/business-type-sheet.component';
import { SettingsSheetComponent } from '../sheets/settings-sheet/settings-sheet.component';
import { TestSheetComponent } from '../sheets/test-sheet/test-sheet.component';
import { LocationSheetComponent } from '../sheets/location-sheet/location-sheet.component';
/**
 * Demo page showcasing the bottom sheet functionality
 */
@Component({
  selector: 'app-demo',
  standalone: true,
  imports: [CommonModule, IonButton, IonIcon, IonContent, NgIf ],
  templateUrl: './demo.page.html',
  styleUrl: './demo.page.scss'
})
export class DemoPage {
  selectedLanguage: Language | null = null;
  selectedNationality: Nationality | null = null;
  selectedBusinessType: BusinessType | null = null;
  selectedLocation: string | null = null;
  selectedLocationText: string = 'None';
  
  // Test sheet event tracking
  testSheetEvents: any[] = [];
  testSheetEventCount: number = 0;
  lastTestSheetEvent: any = null;

  constructor(private bottomSheetService: BottomSheetService) {}
  
  async openLanguageSheet(event?: Event): Promise<void> {
    const ref = await this.bottomSheetService.open<LanguageSheetComponent>(
      LanguageSheetComponent,
      {
        title: 'Select Language',
        componentProps: {
          selectedLanguage: this.selectedLanguage
        },
        breakpoints: [0,0.25,0.5,0.75,1],
        backdropDismiss: true,
        showBackdrop: true,
        },
      event
    );
    console.log(this.selectedLanguage);

    
    const subscription = ref.afterDismissed$.subscribe((data) => {
      if (data) {
        this.selectedLanguage = data as Language;
      }
      subscription.unsubscribe();
    });
  }
  
  async openNationalitySheet(event?: Event): Promise<void> {
    const ref = await this.bottomSheetService.open<NationalitySheetComponent>(
      NationalitySheetComponent,
      {
        title: 'Select Nationality',
        componentProps: {
          selectedNationality: this.selectedNationality?.code
        },
        breakpoints: [0.2,0.4, 0.6, 0.8, 1],
        backdropDismiss: true,
        showBackdrop: true,
      },
      event
    );
    
    const subscription = ref.afterDismissed$.subscribe((data) => {
      if (data) {
        this.selectedNationality = data as Nationality;
      }
      subscription.unsubscribe();
    });
  }
  
  async openBusinessTypeSheet(event?: Event): Promise<void> {
    const ref = await this.bottomSheetService.open<BusinessTypeSheetComponent>(
      BusinessTypeSheetComponent,
      {
        title: 'Select Business Type',
        componentProps: {
          selectedBusinessType: this.selectedBusinessType?.id
        },
        breakpoints: [0.5, 0.75, 1],
        backdropDismiss: true,
        showBackdrop: true
        },
      event
    );
    
    // Listen for business type selection
    const subscription = ref.afterDismissed$.subscribe((data) => {
      if (data) {
        this.selectedBusinessType = data as BusinessType;
      }
      subscription.unsubscribe();
    });
  }
  
  get selectedLanguageText(): string {
    return this.selectedLanguage 
      ? `${this.selectedLanguage.flag} ${this.selectedLanguage.name} (${this.selectedLanguage.code})`
      : 'None';
  }
  
  get selectedNationalityText(): string {
    return this.selectedNationality 
      ? `${this.selectedNationality.flag} ${this.selectedNationality.name} (${this.selectedNationality.code})`
      : 'None';
  }
  
  get selectedBusinessTypeText(): string {
    return this.selectedBusinessType 
      ? `${this.selectedBusinessType.name}`
      : 'None';
  }
  
  async openSettingsSheet(event?: Event): Promise<void> {

    const ref = await this.bottomSheetService.open<SettingsSheetComponent>(
      SettingsSheetComponent,
      {
        title: 'Settings',
        componentProps: {},
        breakpoints: [0.1,0.2,0.3,0.4,0.5,0.6,0.7,0.8,0.9, 1],
        backdropDismiss: true,
        showBackdrop: true,
      },
      event
    );
    const subscription = ref.afterDismissed$.subscribe((data) => {
      subscription.unsubscribe();
    });
  }
  
  async openTestSheet(event?: Event): Promise<void> {
    // Reset events when opening a new sheet
    this.testSheetEvents = [];
    this.testSheetEventCount = 0;
    this.lastTestSheetEvent = null;
    
    const ref = await this.bottomSheetService.open<TestSheetComponent>(
      TestSheetComponent,
      {
        title: 'Test Sheet',
        componentProps: {},
        breakpoints: [0.5, 0.75, 1],
        backdropDismiss: true,
        showBackdrop: true,
      },
      event
    );
    
    // Listen for events while sheet is open (doesn't close the sheet)
    const eventSubscription = ref.event$.subscribe((data) => {
      console.log('[DemoPage] Event received from sheet:', data);
      // Store the event data for visualization
      this.testSheetEvents.push({
        data: data,
        timestamp: new Date()
      });
      this.testSheetEventCount = this.testSheetEvents.length;
      this.lastTestSheetEvent = data;
    });
    
    // Listen for dismissal (when sheet is closed)
    const dismissSubscription = ref.afterDismissed$.subscribe((data) => {
      eventSubscription.unsubscribe();
      dismissSubscription.unsubscribe();
    });
  }
  async openLocationSheet(event?: Event): Promise<void> {
    console.log('[DemoPage] Opening location sheet...');
    
    const ref = await this.bottomSheetService.open<LocationSheetComponent>( 
      LocationSheetComponent,
      {},
      event
    );
    // Listen for location selection
    const subscription = ref.afterDismissed$.subscribe((data) => {
      if (data) {
        console.log('[DemoPage] Location sheet dismissed with data:', data);
        this.selectedLocation = data as string;
        this.selectedLocationText = this.selectedLocation ?? 'None';
      }
      subscription.unsubscribe();
    });
  }
}

