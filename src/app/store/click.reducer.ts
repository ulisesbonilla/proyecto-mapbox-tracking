import { createReducer, on } from '@ngrx/store';
import { trackClick } from './click.actions';

export const initialState = 0;

export const clickReducer = createReducer(

  initialState,

  on(trackClick, (state) => state + 1)

);