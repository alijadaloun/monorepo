import { Injectable, inject } from '@angular/core';
import { ModalController } from '@ionic/angular/standalone';
import { Subject, Observable } from 'rxjs';
import { BottomSheetConfig } from './bottom-sheet-config';
import { BottomSheetComponent } from './bottom-sheet.component';
import { Type } from '@angular/core';

export class BottomSheetRef<T = any> {
  private _afterDismissed$ = new Subject<T>();
  private _event$ = new Subject<any>();
  private _modal: any;
  
  constructor(
    private modalController: ModalController,
    modal: any
  ) {
    this._modal = modal;
  }
  
  setModal(modal: any): void {
    this._modal = modal;
  }
  
  get event$(): Observable<any> {
    return this._event$.asObservable();
  }
  get afterDismissed$(): Observable<T> {
    return this._afterDismissed$.asObservable();
  }
  emit(data?: any): void {
    this._event$.next(data);
  }
  
  async dismiss(data?: T): Promise<boolean> {
    const result = await this._modal.dismiss(data);
    this._afterDismissed$.next(data as T);
    this._afterDismissed$.complete();
    this._event$.complete();
    return result;
  }
}

@Injectable({
  providedIn: 'root'
})

export class BottomSheetService {
  private modalController = inject(ModalController);
  private getTopOffsetFromEvent(event?: Event): number | undefined {
    if (!event) return undefined;
  
    const evt = event as any;
  
    const el =
      (evt.currentTarget as HTMLElement) ||
      (evt.target as HTMLElement)?.closest('ion-button');
  
    if (!el) return undefined;
  
    return Math.round(el.getBoundingClientRect().bottom);
  }
  
  async open<T = any, D = any>(
    component: Type<T>,
    config?: BottomSheetConfig<D>,
    event?: any
  ): Promise<BottomSheetRef<any>> {   
    const topOffset = config?.topOffset ?? this.getTopOffsetFromEvent(event); 
    const cssClasses = ['bottom-sheet-modal'];
    if (topOffset !== undefined && topOffset > 0) {
      cssClasses.push('bottom-sheet-positioned');
    }
    if (config?.cssClass) {
      cssClasses.push(...(Array.isArray(config.cssClass) ? config.cssClass : [config.cssClass]));
    }
    
    const useTopOffset = topOffset !== undefined && topOffset > 0;
    const viewportHeight = window.innerHeight;
    const buttonHeight = viewportHeight - (topOffset || 0);
    const breakpointRatio = buttonHeight / viewportHeight;
    const breakpoints = useTopOffset 
     ? [breakpointRatio, 0.75, 1] : (config?.breakpoints || [0.5, 0.75, 1]);
    const initialBreakpoint = useTopOffset 
     ? breakpointRatio
    : (config?.initialBreakpoint !== undefined ? config.initialBreakpoint : 0); 
    const ref = new BottomSheetRef(this.modalController,null as any);
    const modal = await this.modalController.create({
      component: BottomSheetComponent,
      componentProps: {
        component: component,
        config: config || {},
        bottomSheetRef: ref
      },
      breakpoints: breakpoints,
      initialBreakpoint: initialBreakpoint,
      backdropDismiss: true,
      showBackdrop: true,
      cssClass: cssClasses
    });
    ref.setModal(modal);
    const presentPromise = modal.present();

    await presentPromise;    
    if ((modal as any).__positionObserver) {
      (modal as any).__positionObserver.disconnect();
      delete (modal as any).__positionObserver;
    }
    return ref;
  }
}

