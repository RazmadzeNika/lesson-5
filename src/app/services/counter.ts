import {Injectable} from '@angular/core';
import {BehaviorSubject} from 'rxjs';

@Injectable()
export class CounterService {
  private readonly _count = new BehaviorSubject<number>(0);
  readonly count$ = this._count.asObservable();

  increment() {
    this._count.next(this._count.value + 1);
  }

  decrement() {
    this._count.next(this._count.value - 1);
  }

  set(value: number) {
    this._count.next(value);
  }
}
