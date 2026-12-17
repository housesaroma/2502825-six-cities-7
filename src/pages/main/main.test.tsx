import {render, screen} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {CITIES, NameSpace, SortType} from '../../const';
import {changeCity} from '../../store/app-process/app-process';
import {makeFakeOfferPreview} from '../../test-mocks';
import {withHistory, withStore} from '../../test-wrappers';
import {OfferPreview} from '../../types/offer';
import MainPage from './main';

describe('Page: MainPage', () => {
  const amsterdam = CITIES[3];
  const parisOffers = [
    {...makeFakeOfferPreview(), price: 300},
    {...makeFakeOfferPreview(), price: 100},
    {...makeFakeOfferPreview(), price: 200},
  ];
  const amsterdamOffer = {
    ...makeFakeOfferPreview(),
    city: {name: amsterdam.name, location: {...amsterdam.location}},
  };

  const renderMainPage = (offers: OfferPreview[]) => {
    const {withStoreComponent, mockStore} = withStore(withHistory(<MainPage />), {
      [NameSpace.Offers]: {offers, isOffersLoading: false},
    });
    render(withStoreComponent);

    return mockStore;
  };

  const getCardTitles = () =>
    screen.getAllByRole('article').map((card) => card.querySelector('.place-card__name')?.textContent);

  it('should render cities, offers of active city and map', () => {
    renderMainPage([...parisOffers, amsterdamOffer]);

    CITIES.forEach(({name}) => expect(screen.getByText(name)).toBeInTheDocument());
    expect(screen.getByText(`${parisOffers.length} places to stay in Paris`)).toBeInTheDocument();
    expect(screen.getAllByRole('article')).toHaveLength(parisOffers.length);
    expect(screen.queryByText(amsterdamOffer.title)).not.toBeInTheDocument();
    expect(document.querySelector('.cities__map')).toBeInTheDocument();
  });

  it('should render empty state when active city has no offers', () => {
    renderMainPage([amsterdamOffer]);

    expect(screen.getByText('No places to stay available')).toBeInTheDocument();
    expect(screen.queryByRole('article')).not.toBeInTheDocument();
  });

  it('should dispatch "changeCity" on city click', async () => {
    const mockStore = renderMainPage(parisOffers);

    await userEvent.click(screen.getByText('Amsterdam'));

    expect(mockStore.getActions()).toEqual([changeCity('Amsterdam')]);
  });

  it('should sort offers by selected sort type', async () => {
    renderMainPage(parisOffers);

    expect(getCardTitles()).toEqual(parisOffers.map(({title}) => title));

    await userEvent.click(screen.getAllByText(SortType.Popular)[0]);
    await userEvent.click(screen.getByText(SortType.PriceLowToHigh));

    expect(getCardTitles()).toEqual([parisOffers[1].title, parisOffers[2].title, parisOffers[0].title]);

    await userEvent.click(screen.getAllByText(SortType.PriceLowToHigh)[0]);
    await userEvent.click(screen.getByText(SortType.PriceHighToLow));

    expect(getCardTitles()).toEqual([parisOffers[0].title, parisOffers[2].title, parisOffers[1].title]);
  });

  it('should highlight map marker of hovered offer', async () => {
    renderMainPage(parisOffers);

    await userEvent.hover(screen.getAllByRole('article')[1]);

    const markerIcons = Array.from(document.querySelectorAll('.leaflet-marker-icon'))
      .map((marker) => marker.getAttribute('src'));
    expect(markerIcons).toEqual(['img/pin.svg', 'img/pin-active.svg', 'img/pin.svg']);
  });
});
