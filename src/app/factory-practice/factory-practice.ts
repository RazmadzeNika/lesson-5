import {Component, inject, OnInit} from '@angular/core';
import {WeekendAnalytics} from '../services/weekend-analytics';
import {Analytics} from '../services/analytics';

@Component({
  selector: 'app-factory-practice',
  imports: [],
  templateUrl: './factory-practice.html',
  styleUrl: './factory-practice.css',
  providers: [{
    provide: Analytics,
    useFactory: () => {
      const isWeekend = [0, 6].includes(new Date().getDay());
      return isWeekend ? new WeekendAnalytics() : new Analytics();
    }
  }],
})
export class FactoryPractice implements OnInit {
  #analyticsService = inject(Analytics);

  trackEvent() {
    this.#analyticsService.trackAnalytics();
  }

  ngOnInit() {
    this.trackEvent();
  }
}
