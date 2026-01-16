import {Component, inject} from '@angular/core';
import {CounterService} from '../services/counter';

@Component({
  selector: 'app-test-2',
  imports: [],
  templateUrl: './test-2.html',
  styleUrl: './test-2.css',
  providers: [CounterService],
})
export class Test2 {
  #counterService = inject(CounterService, {self: true});
  /*
  self: true restricts the search to only this component's injector,
  won't look in parent injectors
   */

}
