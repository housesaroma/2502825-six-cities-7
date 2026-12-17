import {render, screen} from '@testing-library/react';
import {AuthorizationStatus, NameSpace} from '../../const';
import {makeFakeAuthInfo, makeFakeOfferPreview} from '../../test-mocks';
import {withHistory, withStore} from '../../test-wrappers';
import HeaderNav from './header-nav';

describe('Component: HeaderNav', () => {
  it('should render "Sign in" link when user is not authorized', () => {
    const {withStoreComponent} = withStore(withHistory(<HeaderNav />), {
      [NameSpace.User]: {authorizationStatus: AuthorizationStatus.NoAuth, user: null},
    });

    render(withStoreComponent);

    expect(screen.getByText('Sign in')).toBeInTheDocument();
    expect(screen.queryByText('Sign out')).not.toBeInTheDocument();
  });

  it('should render email, favorites count and "Sign out" when user is authorized', () => {
    const user = makeFakeAuthInfo();
    const favorites = [makeFakeOfferPreview(), makeFakeOfferPreview()];
    const {withStoreComponent} = withStore(withHistory(<HeaderNav />), {
      [NameSpace.User]: {authorizationStatus: AuthorizationStatus.Auth, user},
      [NameSpace.Favorites]: {favorites, isFavoritesLoading: false},
    });

    render(withStoreComponent);

    expect(screen.getByText(user.email)).toBeInTheDocument();
    expect(screen.getByText(String(favorites.length))).toHaveClass('header__favorite-count');
    expect(screen.getByText('Sign out')).toBeInTheDocument();
    expect(screen.queryByText('Sign in')).not.toBeInTheDocument();
  });
});
