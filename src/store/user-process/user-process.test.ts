import {AuthorizationStatus} from '../../const';
import {makeFakeAuthInfo} from '../../test-mocks';
import {checkAuthAction, loginAction, logoutAction} from '../api-actions';
import {userProcess} from './user-process';

describe('UserProcess Slice', () => {
  const initialState = {
    authorizationStatus: AuthorizationStatus.Unknown,
    user: null,
  };

  it('should return initial state with empty action', () => {
    const emptyAction = {type: ''};

    const result = userProcess.reducer(undefined, emptyAction);

    expect(result).toEqual(initialState);
  });

  it('should return current state with empty action', () => {
    const emptyAction = {type: ''};
    const state = {authorizationStatus: AuthorizationStatus.Auth, user: makeFakeAuthInfo()};

    const result = userProcess.reducer(state, emptyAction);

    expect(result).toEqual(state);
  });

  it('should set "Auth" and user with "checkAuthAction.fulfilled"', () => {
    const user = makeFakeAuthInfo();
    const expectedState = {authorizationStatus: AuthorizationStatus.Auth, user};

    const result = userProcess.reducer(initialState, {type: checkAuthAction.fulfilled.type, payload: user});

    expect(result).toEqual(expectedState);
  });

  it('should set "NoAuth" with "checkAuthAction.rejected"', () => {
    const expectedState = {authorizationStatus: AuthorizationStatus.NoAuth, user: null};

    const result = userProcess.reducer(initialState, {type: checkAuthAction.rejected.type});

    expect(result).toEqual(expectedState);
  });

  it('should set "Auth" and user with "loginAction.fulfilled"', () => {
    const user = makeFakeAuthInfo();
    const state = {authorizationStatus: AuthorizationStatus.NoAuth, user: null};
    const expectedState = {authorizationStatus: AuthorizationStatus.Auth, user};

    const result = userProcess.reducer(state, {type: loginAction.fulfilled.type, payload: user});

    expect(result).toEqual(expectedState);
  });

  it('should set "NoAuth" and clear user with "logoutAction.fulfilled"', () => {
    const state = {authorizationStatus: AuthorizationStatus.Auth, user: makeFakeAuthInfo()};
    const expectedState = {authorizationStatus: AuthorizationStatus.NoAuth, user: null};

    const result = userProcess.reducer(state, {type: logoutAction.fulfilled.type});

    expect(result).toEqual(expectedState);
  });

  it('should set "NoAuth" and clear user with "logoutAction.rejected"', () => {
    const state = {authorizationStatus: AuthorizationStatus.Auth, user: makeFakeAuthInfo()};
    const expectedState = {authorizationStatus: AuthorizationStatus.NoAuth, user: null};

    const result = userProcess.reducer(state, {type: logoutAction.rejected.type});

    expect(result).toEqual(expectedState);
  });
});
