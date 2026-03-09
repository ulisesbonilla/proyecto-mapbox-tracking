import { clickReducer, initialState } from './click.reducer';
import { trackClick } from './click.actions';

describe('clickReducer', () => {

  it('should increment click counter', () => {

    const action = trackClick();

    const state = clickReducer(initialState, action);

    expect(state).toBe(1);

  });

});