import {render, screen} from '@testing-library/react';
import {makeFakeOfferPreview} from '../../test-mocks';
import {withHistory, withStore} from '../../test-wrappers';
import OffersList from './offers-list';

describe('Component: OffersList', () => {
  it('should render card for every offer', () => {
    const offers = [makeFakeOfferPreview(), makeFakeOfferPreview(), makeFakeOfferPreview()];
    const {withStoreComponent} = withStore(withHistory(<OffersList offers={offers} />));

    render(withStoreComponent);

    expect(screen.getAllByRole('article')).toHaveLength(offers.length);
    offers.forEach(({title}) => {
      expect(screen.getByText(title)).toBeInTheDocument();
    });
  });

  it('should use classes of "near-places" variant', () => {
    const offers = [makeFakeOfferPreview()];
    const {withStoreComponent} = withStore(withHistory(<OffersList offers={offers} variant="near-places" />));

    render(withStoreComponent);

    expect(screen.getByRole('article')).toHaveClass('near-places__card');
  });
});
