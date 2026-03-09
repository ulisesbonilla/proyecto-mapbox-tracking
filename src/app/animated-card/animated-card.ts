import { Component } from '@angular/core';
import { trigger, state, style, transition, animate } from '@angular/animations';

@Component({
  selector: 'app-animated-card',
  standalone: true,
  templateUrl: './animated-card.html',
  animations:[

    trigger('openClose',[

      state('open', style({
        opacity:1,
        transform:'scale(1)'
      })),

      state('closed', style({
        opacity:0.5,
        transform:'scale(0.8)'
      })),

      transition('open <=> closed',[
        animate('0.5s')
      ])

    ])

  ]
})
export class AnimatedCard {

  isOpen = true;

  toggle(){
    this.isOpen = !this.isOpen;
  }

}