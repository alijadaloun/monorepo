import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { BottomSheetRef } from 'ui';

@Component({
  selector: 'app-test-sheet',
  standalone: true,
  imports: [CommonModule, IonicModule],
  templateUrl: './test-sheet.component.html',
  styleUrl: './test-sheet.component.scss'
})
export class TestSheetComponent {
  bottomSheetRef = inject(BottomSheetRef);
  private clickCount = 0;
  
  onButtonClick(): void {
    this.clickCount++;
    this.bottomSheetRef.emit({ 
      message: 'Button clicked',
      clickNumber: this.clickCount,
      timestamp: new Date().toISOString()
    });
  } 
}

