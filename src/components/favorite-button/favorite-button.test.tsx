import {render, screen, waitFor} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {createMemoryHistory} from 'history';
import {APIRoute, AppRoute, AuthorizationStatus, NameSpace} from '../../const';
import {changeFavoriteStatusAction} from '../../store/api-actions';
import {extractActionsTypes, makeFakeAuthInfo, makeFakeOfferPreview} from '../../test-mocks';
import {withHistory, withStore} from '../../test-wrappers';
import FavoriteButton from './favorite-button';

describe('Component: FavoriteButton', () => {
  const authState = {
    [NameSpace.User]: {authorizationStatus: AuthorizationStatus.Auth, user: makeFakeAuthInfo()},
  };

  it('should render inactive button when offer is not favorite', () => {
    const {withStoreComponent} = withStore(withHistory(
      <FavoriteButton offerId="some-id" isFavorite={false} variant="place-card" />
    ));

    render(withStoreComponent);

    expect(screen.getByRole('button')).not.toHaveClass('place-card__bookmark-button--active');
    expect(screen.getByText('To bookmarks')).toBeInTheDocument();
  });

  it('should render active button when offer is favorite', () => {
    const {withStoreComponent} = withStore(withHistory(
      <FavoriteButton offerId="some-id" isFavorite variant="offer" />
    ));

    render(withStoreComponent);

    expect(screen.getByRole('button')).toHaveClass('offer__bookmark-button--active');
    expect(screen.getByText('In bookmarks')).toBeInTheDocument();
  });

  it('should redirect to "/login" on click when user is not authorized', async () => {
    const mockHistory = createMemoryHistory();
    const {withStoreComponent, mockStore} = withStore(withHistory(
      <FavoriteButton offerId="some-id" isFavorite={false} variant="place-card" />,
      mockHistory
    ));
    render(withStoreComponent);

    await userEvent.click(screen.getByRole('button'));

    expect(mockHistory.location.pathname).toBe(AppRoute.Login);
    expect(mockStore.getActions()).toEqual([]);
  });

  it('should add offer to favorites on click when user is authorized', async () => {
    const offer = makeFakeOfferPreview();
    const {withStoreComponent, mockStore, mockAxiosAdapter} = withStore(withHistory(
      <FavoriteButton offerId={offer.id} isFavorite={false} variant="place-card" />
    ), authState);
    mockAxiosAdapter.onPost(`${APIRoute.Favorite}/${offer.id}/1`).reply(201, {...offer, isFavorite: true});
    render(withStoreComponent);

    await userEvent.click(screen.getByRole('button'));

    await waitFor(() => {
      expect(extractActionsTypes(mockStore.getActions())).toEqual([
        changeFavoriteStatusAction.pending.type,
        changeFavoriteStatusAction.fulfilled.type,
      ]);
    });
  });

  it('should remove offer from favorites on click when offer is favorite', async () => {
    const offer = {...makeFakeOfferPreview(), isFavorite: true};
    const {withStoreComponent, mockStore, mockAxiosAdapter} = withStore(withHistory(
      <FavoriteButton offerId={offer.id} isFavorite variant="offer" />
    ), authState);
    mockAxiosAdapter.onPost(`${APIRoute.Favorite}/${offer.id}/0`).reply(200, {...offer, isFavorite: false});
    render(withStoreComponent);

    await userEvent.click(screen.getByRole('button'));

    await waitFor(() => {
      expect(extractActionsTypes(mockStore.getActions())).toEqual([
        changeFavoriteStatusAction.pending.type,
        changeFavoriteStatusAction.fulfilled.type,
      ]);
    });
  });
});
