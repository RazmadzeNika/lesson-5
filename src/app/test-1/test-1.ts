import {Component, inject} from '@angular/core';
import {CounterService} from '../services/counter';
import {WeekendAnalytics} from '../services/weekend-analytics';
import {AsyncPipe} from '@angular/common';

@Component({
  selector: 'app-test-1',
  imports: [
    AsyncPipe
  ],
  templateUrl: './test-1.html',
  styleUrl: './test-1.css',
  providers: [WeekendAnalytics]
})
export class Test1{
  counterService = inject(CounterService, {skipSelf: true});
  /*
  Using skipSelf to avoid getting the CounterService from this component's injector.
  Instead, Angular will search only in parent injectors .
  This is useful when this component provides its own instance but needs the parent's instance.
  It is also very useful performance-wise.
   */
}
