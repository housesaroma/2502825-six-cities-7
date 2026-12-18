import {render, screen, waitFor} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {createMemoryHistory} from 'history';
import {Route, Routes} from 'react-router-dom';
import {APIRoute, AppRoute, AuthorizationStatus, NameSpace} from '../../const';
import {loginAction} from '../../store/api-actions';
import {changeCity} from '../../store/app-process/app-process';
import {extractActionsTypes, makeFakeAuthInfo} from '../../test-mocks';
import {withHistory, withStore} from '../../test-wrappers';
import LoginPage from './login';

describe('Page: LoginPage', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  const fillForm = async (email: string, password: string) => {
    await userEvent.type(screen.getByPlaceholderText('Email'), email);
    await userEvent.type(screen.getByPlaceholderText('Password'), password);
  };

  it('should render login form for unauthorized user', () => {
    const {withStoreComponent} = withStore(withHistory(<LoginPage />));

    render(withStoreComponent);

    expect(screen.getByRole('heading', {name: 'Sign in'})).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Email')).toHaveAttribute('type', 'email');
    expect(screen.getByPlaceholderText('Password')).toHaveAttribute('type', 'password');
    expect(screen.getByRole('button', {name: 'Sign in'})).toBeInTheDocument();
  });

  it('should redirect authorized user to main page', () => {
    const mockHistory = createMemoryHistory();
    mockHistory.push(AppRoute.Login);
    const {withStoreComponent} = withStore(withHistory(
      <Routes>
        <Route path={AppRoute.Main} element={<span>Main Page</span>} />
        <Route path={AppRoute.Login} element={<LoginPage />} />
      </Routes>,
      mockHistory
    ), {
      [NameSpace.User]: {authorizationStatus: AuthorizationStatus.Auth, user: makeFakeAuthInfo()},
    });

    render(withStoreComponent);

    expect(screen.getByText('Main Page')).toBeInTheDocument();
    expect(mockHistory.location.pathname).toBe(AppRoute.Main);
  });

  it('should dispatch "loginAction" with entered email and password', async () => {
    const authInfo = makeFakeAuthInfo();
    const {withStoreComponent, mockStore, mockAxiosAdapter} = withStore(withHistory(<LoginPage />));
    mockAxiosAdapter.onPost(APIRoute.Login).reply(200, authInfo);
    render(withStoreComponent);
    await fillForm('keks@mail.ru', 'secret1');

    await userEvent.click(screen.getByRole('button', {name: 'Sign in'}));

    await waitFor(() => {
      expect(extractActionsTypes(mockStore.getActions())).toEqual([
        loginAction.pending.type,
        loginAction.fulfilled.type,
      ]);
    });
    expect(JSON.parse(mockAxiosAdapter.history.post[0].data as string)).toEqual({
      email: 'keks@mail.ru',
      password: 'secret1',
    });
  });

  it('should render random city from the list', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.5);
    const {withStoreComponent} = withStore(withHistory(<LoginPage />));

    render(withStoreComponent);

    expect(screen.getByRole('link', {name: 'Amsterdam'})).toHaveAttribute('href', AppRoute.Main);
  });

  it('should set random city and navigate to main page on city click', async () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.9);
    const mockHistory = createMemoryHistory();
    mockHistory.push(AppRoute.Login);
    const {withStoreComponent, mockStore} = withStore(withHistory(<LoginPage />, mockHistory));
    render(withStoreComponent);

    await userEvent.click(screen.getByRole('link', {name: 'Dusseldorf'}));

    expect(mockStore.getActions()).toEqual([changeCity('Dusseldorf')]);
    expect(mockHistory.location.pathname).toBe(AppRoute.Main);
  });

  it('should not dispatch "loginAction" when password has no digit', async () => {
    const {withStoreComponent, mockStore} = withStore(withHistory(<LoginPage />));
    render(withStoreComponent);
    await fillForm('keks@mail.ru', 'secret');

    await userEvent.click(screen.getByRole('button', {name: 'Sign in'}));

    expect(mockStore.getActions()).toEqual([]);
  });
});
