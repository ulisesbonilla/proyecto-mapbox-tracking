import { Directive, ElementRef, HostListener } from '@angular/core';
import { Store } from '@ngrx/store';
import { trackClick } from './store/click.actions';

@Directive({
  selector: '[appTracking]',
  standalone: true
})
export class TrackingDirective {

  constructor(
    private element: ElementRef,
    private store: Store
  ){}

  @HostListener('click')
  onClick(){

    const tag = this.element.nativeElement.getAttribute('tracking-tag');

    console.log('Tracking tag:', tag);

    this.store.dispatch(trackClick());

  }

}