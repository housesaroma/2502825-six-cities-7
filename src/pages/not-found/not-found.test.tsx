import {render, screen} from '@testing-library/react';
import {AuthorizationStatus, NameSpace} from '../../const';
import {makeFakeAuthInfo} from '../../test-mocks';
import {withHistory, withStore} from '../../test-wrappers';
import NotFoundPage from './not-found';

describe('Page: NotFoundPage', () => {
  it('should render message and link to main page', () => {
    const {withStoreComponent} = withStore(withHistory(<NotFoundPage />));

    render(withStoreComponent);

    expect(screen.getByText('404. Page not found')).toBeInTheDocument();
    expect(screen.getByRole('link', {name: 'Go to main page'})).toHaveAttribute('href', '/');
  });

  it('should render "Sign in" link in header for unauthorized user', () => {
    const {withStoreComponent} = withStore(withHistory(<NotFoundPage />));

    render(withStoreComponent);

    expect(screen.getByText('Sign in')).toBeInTheDocument();
  });

  it('should render user email in header for authorized user', () => {
    const user = makeFakeAuthInfo();
    const {withStoreComponent} = withStore(withHistory(<NotFoundPage />), {
      [NameSpace.User]: {authorizationStatus: AuthorizationStatus.Auth, user},
    });

    render(withStoreComponent);

    expect(screen.getByText(user.email)).toBeInTheDocument();
    expect(screen.getByText('Sign out')).toBeInTheDocument();
  });
});
