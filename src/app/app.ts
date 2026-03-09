import { Component } from '@angular/core';
import { MapComponent } from './map/map';
import { AnimatedCard } from './animated-card/animated-card';
import { TrackingDirective } from './tracking';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    MapComponent,
    AnimatedCard,
    TrackingDirective
  ],
  templateUrl: './app.html'
})
export class App {

  clicks$: Observable<number>;

  constructor(private store: Store<{clicks:number}>){
    this.clicks$ = store.select('clicks');
  }

}