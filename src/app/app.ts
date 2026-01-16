import {Component, signal} from '@angular/core';
import {Test1} from './test-1/test-1';
import {FactoryPractice} from './factory-practice/factory-practice';

@Component({
  selector: 'app-root',
  imports: [ Test1, FactoryPractice],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('lesson-5');
}
