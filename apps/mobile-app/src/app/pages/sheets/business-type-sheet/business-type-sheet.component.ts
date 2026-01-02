import { Component, Input, Output, EventEmitter, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ModalController } from '@ionic/angular/standalone';
import { IonicModule } from '@ionic/angular';

export interface BusinessType {
  id: string;
  name: string;
  icon: string;
  description?: string;
}

export interface BusinessTypeSheetProps {
  selectedBusinessType?: string;
  onBusinessTypeSelect?: (businessType: BusinessType) => void;
}

/**
 * Demo component for business type selection bottom sheet
 */
@Component({
  selector: 'app-business-type-sheet',
  standalone: true,
  imports: [CommonModule, IonicModule],
  templateUrl: './business-type-sheet.component.html',
  styleUrl: './business-type-sheet.component.scss'
})
export class BusinessTypeSheetComponent {
  @Input() selectedBusinessType?: string;
  @Output() businessTypeSelected = new EventEmitter<BusinessType>();
  
  private modalController = inject(ModalController);
  
  businessTypes: BusinessType[] = [
    { id: 'hospital', name: 'Hospital', icon: 'medical', description: 'Medical facility providing healthcare services' },
    { id: 'university', name: 'University', icon: 'school', description: 'Higher education institution' },
    { id: 'school', name: 'School', icon: 'library', description: 'Educational institution for students' },
    { id: 'clinic', name: 'Clinic', icon: 'medical-outline', description: 'Small medical facility' },
    { id: 'pharmacy', name: 'Pharmacy', icon: 'flask', description: 'Drug store and medication dispensary' },
    { id: 'restaurant', name: 'Restaurant', icon: 'restaurant', description: 'Food service establishment' },
    { id: 'hotel', name: 'Hotel', icon: 'bed', description: 'Accommodation and hospitality services' },
    { id: 'retail', name: 'Retail Store', icon: 'storefront', description: 'Consumer goods retail outlet' },
    { id: 'gym', name: 'Gym & Fitness', icon: 'barbell', description: 'Fitness and wellness center' },
    { id: 'salon', name: 'Salon & Spa', icon: 'cut', description: 'Beauty and personal care services' },
    { id: 'bank', name: 'Bank', icon: 'card', description: 'Financial services institution' },
    { id: 'office', name: 'Office', icon: 'business', description: 'Corporate office space' }
  ];
  
  async selectBusinessType(businessType: BusinessType): Promise<void> {
    console.log('[BusinessTypeSheetComponent] Business type selected:', businessType);
    this.businessTypeSelected.emit(businessType);
    
    // Dismiss the modal with the selected business type as data
    const modal = await this.modalController.getTop();
    if (modal) {
      console.log('[BusinessTypeSheetComponent] Dismissing modal with data:', businessType);
      await modal.dismiss(businessType);
    }
  }
  
  isSelected(businessTypeId: string): boolean {
    return this.selectedBusinessType === businessTypeId;
  }
}

