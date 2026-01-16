import {Injectable} from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Analytics {
  trackAnalytics(): void {
    console.log('Analytics is tracked');
  }
}
