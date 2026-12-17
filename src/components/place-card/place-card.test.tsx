import {render, screen} from '@testing-library/react';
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
});
