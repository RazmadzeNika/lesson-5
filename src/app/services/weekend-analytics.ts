import {Injectable} from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class WeekendAnalytics {
  trackAnalytics(): void {
    console.log('Analytics is tracked for weekend');
  }
}
