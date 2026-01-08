export interface BottomSheetConfig<T = any> {
  title?: string;
  componentProps?: T;
  breakpoints?: number[];
  initialBreakpoint?: number;
  backdropDismiss?: boolean;
  showBackdrop?: boolean;
  cssClass?: string | string[];
  topOffset?: number;
}

