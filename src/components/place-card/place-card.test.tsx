import {render, screen} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {createMemoryHistory} from 'history';
import {makeFakeOfferPreview} from '../../test-mocks';
import {withHistory, withStore} from '../../test-wrappers';
import PlaceCard from './place-card';

describe('Component: PlaceCard', () => {
  it('should render offer info and link to offer page', () => {
    const offer = {...makeFakeOfferPreview(), type: 'room' as const, isPremium: true};
    const {withStoreComponent} = withStore(withHistory(<PlaceCard offer={offer} />));

    render(withStoreComponent);

    expect(screen.getByText('Premium')).toBeInTheDocument();
    expect(screen.getByText(`€${offer.price}`)).toBeInTheDocument();
    expect(screen.getByText('Room')).toBeInTheDocument();
    expect(screen.getByAltText(offer.title)).toHaveAttribute('src', offer.previewImage);
    screen.getAllByRole('link', {name: offer.title}).forEach((link) => {
      expect(link).toHaveAttribute('href', `/offer/${offer.id}`);
    });
  });

  it('should not render "Premium" mark for regular offer', () => {
    const offer = {...makeFakeOfferPreview(), isPremium: false};
    const {withStoreComponent} = withStore(withHistory(<PlaceCard offer={offer} />));

    render(withStoreComponent);

    expect(screen.queryByText('Premium')).not.toBeInTheDocument();
  });

  it('should use classes of "favorites" variant', () => {
    const offer = makeFakeOfferPreview();
    const {withStoreComponent} = withStore(withHistory(<PlaceCard offer={offer} variant="favorites" />));

    render(withStoreComponent);

    expect(screen.getByRole('article')).toHaveClass('favorites__card');
  });

  it('should call "onActiveOfferChange" with offer id on hover and with null on unhover', async () => {
    const offer = makeFakeOfferPreview();
    const handleActiveOfferChange = vi.fn();
    const {withStoreComponent} = withStore(withHistory(
      <PlaceCard offer={offer} onActiveOfferChange={handleActiveOfferChange} />
    ));
    render(withStoreComponent);

    await userEvent.hover(screen.getByRole('article'));
    expect(handleActiveOfferChange).toHaveBeenLastCalledWith(offer.id);

    await userEvent.unhover(screen.getByRole('article'));
    expect(handleActiveOfferChange).toHaveBeenLastCalledWith(null);
  });

  it('should navigate to offer page on title click', async () => {
    const offer = makeFakeOfferPreview();
    const mockHistory = createMemoryHistory();
    const {withStoreComponent} = withStore(withHistory(<PlaceCard offer={offer} />, mockHistory));
    render(withStoreComponent);

    await userEvent.click(screen.getByText(offer.title));

    expect(mockHistory.location.pathname).toBe(`/offer/${offer.id}`);
  });
});
