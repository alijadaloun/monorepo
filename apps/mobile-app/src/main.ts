import { bootstrapApplication } from '@angular/platform-browser';
import { RouteReuseStrategy, provideRouter, withPreloading, PreloadAllModules } from '@angular/router';
import { IonicRouteStrategy, provideIonicAngular } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { 
  flagOutline, 
  languageOutline, 
  businessOutline, 
  settingsOutline,
  close,
  chevronForward,
  checkmark,
  notifications,
  moon,
  volumeHigh,
  language,
  save,
  lockClosed,
  medical,
  school,
  library,
  medicalOutline,
  flask,
  restaurant,
  bed,
  storefront,
  barbell,
  cut,
  card,
  business,
  checkmarkCircleOutline,
  locationOutline
} from 'ionicons/icons';

import { routes } from './app/app.routes';
import { AppComponent } from './app/app.component';

// Register icons
addIcons({
  'flag-outline': flagOutline,
  'language-outline': languageOutline,
  'business-outline': businessOutline,
  'settings-outline': settingsOutline,
  'close': close,
  'chevron-forward': chevronForward,
  'checkmark': checkmark,
  'notifications': notifications,
  'moon': moon,
  'volume-high': volumeHigh,
  'language': language,
  'save': save,
  'lock-closed': lockClosed,
  'medical': medical,
  'school': school,
  'library': library,
  'medical-outline': medicalOutline,
  'flask': flask,
  'restaurant': restaurant,
  'bed': bed,
  'storefront': storefront,
  'barbell': barbell,
  'cut': cut,
  'card': card,
  'business': business,
  'checkmark-circle-outline': checkmarkCircleOutline,
  'location-outline': locationOutline
});

bootstrapApplication(AppComponent, {
  providers: [
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    provideIonicAngular(),
    provideRouter(routes, withPreloading(PreloadAllModules)),
  ],
});
