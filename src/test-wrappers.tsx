import {Action} from '@reduxjs/toolkit';
import {configureMockStore, MockStore} from '@jedmao/redux-mock-store';
import MockAdapter from 'axios-mock-adapter';
import {createMemoryHistory, MemoryHistory} from 'history';
import {Provider} from 'react-redux';
import {HistoryRouterProps, unstable_HistoryRouter as HistoryRouter} from 'react-router-dom';
import thunk from 'redux-thunk';
import {createAPI} from './services/api';
import {AppThunkDispatch, makeFakeStore} from './test-mocks';
import {State} from './types/state';

export function withHistory(component: JSX.Element, history?: MemoryHistory) {
  const memoryHistory = history ?? createMemoryHistory();

  return (
    <HistoryRouter history={memoryHistory as unknown as HistoryRouterProps['history']}>
      {component}
    </HistoryRouter>
  );
}

type ComponentWithMockStore = {
  withStoreComponent: JSX.Element;
  mockStore: MockStore;
  mockAxiosAdapter: MockAdapter;
};

export function makeMockStore(initialState: Partial<State> = {}) {
  const axios = createAPI();
  const mockAxiosAdapter = new MockAdapter(axios);
  const middleware = [thunk.withExtraArgument(axios)];
  const mockStoreCreator = configureMockStore<State, Action<string>, AppThunkDispatch>(middleware);
  const mockStore = mockStoreCreator(makeFakeStore(initialState));

  return {mockStore, mockAxiosAdapter};
}

export function withStore(component: JSX.Element, initialState: Partial<State> = {}): ComponentWithMockStore {
  const {mockStore, mockAxiosAdapter} = makeMockStore(initialState);

  return {
    withStoreComponent: <Provider store={mockStore}>{component}</Provider>,
    mockStore,
    mockAxiosAdapter,
  };
}
