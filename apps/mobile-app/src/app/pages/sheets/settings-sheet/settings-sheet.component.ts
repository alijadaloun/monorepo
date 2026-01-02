import { Component, Input, Output, EventEmitter, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ModalController } from '@ionic/angular/standalone';
import { IonicModule } from '@ionic/angular';

export interface SettingItem {
  id: string;
  label: string;
  description?: string;
  icon: string;
  type: 'toggle' | 'button' | 'select';
  value?: boolean | string;
  options?: { label: string; value: string }[];
}

export interface SettingsSheetProps {
  settings?: SettingItem[];
  onSettingChange?: (settingId: string, value: any) => void;
}

/**
 * Mock design component for settings bottom sheet with modern UI
 */
@Component({
  selector: 'app-settings-sheet',
  standalone: true,
  imports: [CommonModule, IonicModule],
  templateUrl: './settings-sheet.component.html',
  styleUrl: './settings-sheet.component.scss'
})
export class SettingsSheetComponent {
  @Input() settings?: SettingItem[];
  @Output() settingChanged = new EventEmitter<{ id: string; value: any }>();
  
  private modalController = inject(ModalController);
  
  // Mock settings data with modern design
  defaultSettings: SettingItem[] = [
    {
      id: 'notifications',
      label: 'Push Notifications',
      description: 'Receive notifications about updates and messages',
      icon: 'notifications',
      type: 'toggle',
      value: true
    },
    {
      id: 'dark-mode',
      label: 'Dark Mode',
      description: 'Switch to dark theme',
      icon: 'moon',
      type: 'toggle',
      value: false
    },
    {
      id: 'sound',
      label: 'Sound Effects',
      description: 'Play sounds for interactions',
      icon: 'volume-high',
      type: 'toggle',
      value: true
    },
    {
      id: 'language',
      label: 'Language',
      description: 'Choose your preferred language',
      icon: 'language',
      type: 'select',
      value: 'en',
      options: [
        { label: 'English', value: 'en' },
        { label: 'Spanish', value: 'es' },
        { label: 'French', value: 'fr' },
        { label: 'German', value: 'de' }
      ]
    },
    {
      id: 'auto-save',
      label: 'Auto Save',
      description: 'Automatically save your work',
      icon: 'save',
      type: 'toggle',
      value: true
    },
    {
      id: 'privacy',
      label: 'Privacy Settings',
      description: 'Manage your privacy preferences',
      icon: 'lock-closed',
      type: 'button',
      value: 'open'
    }
  ];
  
  get displaySettings(): SettingItem[] {
    return this.settings || this.defaultSettings;
  }
  
  async onToggleChange(setting: SettingItem, event: any): Promise<void> {
    const newValue = event.detail.checked;
    setting.value = newValue;
    console.log('[SettingsSheetComponent] Setting changed:', setting.id, '=', newValue);
    this.settingChanged.emit({ id: setting.id, value: newValue });
  }
  
  async onSelectChange(setting: SettingItem, event: any): Promise<void> {
    const newValue = event.detail.value;
    setting.value = newValue;
    console.log('[SettingsSheetComponent] Setting changed:', setting.id, '=', newValue);
    this.settingChanged.emit({ id: setting.id, value: newValue });
  }
  
  async onButtonClick(setting: SettingItem): Promise<void> {
    console.log('[SettingsSheetComponent] Button clicked:', setting.id);
    this.settingChanged.emit({ id: setting.id, value: 'clicked' });
    
    // For demo purposes, dismiss on privacy button click
    if (setting.id === 'privacy') {
      const modal = await this.modalController.getTop();
      if (modal) {
        console.log('[SettingsSheetComponent] Dismissing modal');
        await modal.dismiss({ action: 'privacy-opened' });
      }
    }
  }
  
  async closeSheet(): Promise<void> {
    const modal = await this.modalController.getTop();
    if (modal) {
      console.log('[SettingsSheetComponent] Closing sheet');
      await modal.dismiss({ action: 'closed' });
    }
  }
}

