import {DEFAULT_CITY} from '../../const';
import {appProcess, changeCity} from './app-process';

describe('AppProcess Slice', () => {
  it('should return initial state with empty action', () => {
    const emptyAction = {type: ''};
    const expectedState = {city: DEFAULT_CITY};

    const result = appProcess.reducer(undefined, emptyAction);

    expect(result).toEqual(expectedState);
  });

  it('should return current state with empty action', () => {
    const emptyAction = {type: ''};
    const initialState = {city: 'Amsterdam' as const};

    const result = appProcess.reducer(initialState, emptyAction);

    expect(result).toEqual(initialState);
  });

  it('should change city with "changeCity" action', () => {
    const initialState = {city: DEFAULT_CITY};
    const expectedCity = 'Hamburg';

    const result = appProcess.reducer(initialState, changeCity(expectedCity));

    expect(result.city).toBe(expectedCity);
  });
});
