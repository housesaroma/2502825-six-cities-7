import {render, screen} from '@testing-library/react';
import {withHistory, withStore} from '../../test-wrappers';
import FavoriteButton from './favorite-button';

describe('Component: FavoriteButton', () => {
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
});
