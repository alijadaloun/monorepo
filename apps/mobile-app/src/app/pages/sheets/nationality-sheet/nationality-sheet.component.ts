import { Component, Input, Output, EventEmitter, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ModalController } from '@ionic/angular/standalone';
import { IonicModule } from '@ionic/angular';

export interface Nationality {
  code: string;
  name: string;
  flag: string;
}

export interface NationalitySheetProps {
  selectedNationality?: string;
  onNationalitySelect?: (nationality: Nationality) => void;
}

/**
 * Demo component for nationality selection bottom sheet
 */
@Component({
  selector: 'app-nationality-sheet',
  standalone: true,
  imports: [CommonModule, IonicModule],
  templateUrl: './nationality-sheet.component.html',
  styleUrl: './nationality-sheet.component.scss'
})
export class NationalitySheetComponent {
  @Input() selectedNationality?: string;
  @Output() nationalitySelected = new EventEmitter<Nationality>();
  
  private modalController = inject(ModalController);
  
  nationalities: Nationality[] = [
    { code: 'US', name: 'United States', flag: '🇺🇸' },
    { code: 'GB', name: 'United Kingdom', flag: '🇬🇧' },
    { code: 'CA', name: 'Canada', flag: '🇨🇦' },
    { code: 'AU', name: 'Australia', flag: '🇦🇺' },
    { code: 'DE', name: 'Germany', flag: '🇩🇪' },
    { code: 'FR', name: 'France', flag: '🇫🇷' },
    { code: 'IT', name: 'Italy', flag: '🇮🇹' },
    { code: 'ES', name: 'Spain', flag: '🇪🇸' },
    { code: 'BR', name: 'Brazil', flag: '🇧🇷' },
    { code: 'MX', name: 'Mexico', flag: '🇲🇽' },
    { code: 'JP', name: 'Japan', flag: '🇯🇵' },
    { code: 'CN', name: 'China', flag: '🇨🇳' },
    { code: 'IN', name: 'India', flag: '🇮🇳' },
    { code: 'RU', name: 'Russia', flag: '🇷🇺' },
    { code: 'KR', name: 'South Korea', flag: '🇰🇷' }
  ];
  
  async selectNationality(nationality: Nationality): Promise<void> {
    console.log('[NationalitySheetComponent] Nationality selected:', nationality);
    this.nationalitySelected.emit(nationality);
    
    // Dismiss the modal with the selected nationality as data
    const modal = await this.modalController.getTop();
    if (modal) {
      console.log('[NationalitySheetComponent] Dismissing modal with data:', nationality);
      await modal.dismiss(nationality);
    }
  }
  
  isSelected(nationalityCode: string): boolean {
    return this.selectedNationality === nationalityCode;
  }
}

