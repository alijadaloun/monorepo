import { Component, Input, Output, EventEmitter, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ModalController } from '@ionic/angular/standalone';
import { IonicModule } from '@ionic/angular';

export interface Language {
  code: string;
  name: string;
  flag: string;
}

export interface LanguageSheetProps {
  selectedLanguage?: Language;
  onLanguageSelect?: (language: Language) => void;
}

/**
 * Demo component for language selection bottom sheet
 */
@Component({
  selector: 'app-language-sheet',
  standalone: true,
  imports: [CommonModule, IonicModule],
  templateUrl: './language-sheet.component.html',
  styleUrl: './language-sheet.component.scss'
})
export class LanguageSheetComponent {
  @Input() selectedLanguage?: Language;
  @Output() languageSelected = new EventEmitter<Language>();
  
  private modalController = inject(ModalController);
  
  languages: Language[] = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'es', name: 'Spanish', flag: '🇪🇸' },
    { code: 'fr', name: 'French', flag: '🇫🇷' },
    { code: 'de', name: 'German', flag: '🇩🇪' },
    { code: 'it', name: 'Italian', flag: '🇮🇹' },
    { code: 'pt', name: 'Portuguese', flag: '🇵🇹' },
    { code: 'ja', name: 'Japanese', flag: '🇯🇵' },
    { code: 'zh', name: 'Chinese', flag: '🇨🇳' }
  ];
  
  async selectLanguage(language: Language): Promise<void> {
    console.log('[LanguageSheetComponent] Language selected:', language);
    this.languageSelected.emit(language);
    
    // Dismiss the modal with the selected language as data
    const modal = await this.modalController.getTop();
    if (modal) {
      console.log('[LanguageSheetComponent] Dismissing modal with data:', language);
      await modal.dismiss(language);
    }
  }
  
  isSelected(language: Language): boolean {
    return this.selectedLanguage?.code === language.code;
  }
}

