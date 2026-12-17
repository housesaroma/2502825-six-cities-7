import {render} from '@testing-library/react';
import {CITIES} from '../../const';
import {makeFakeOfferPreview} from '../../test-mocks';
import Map from './map';

const DEFAULT_ICON_URL = 'img/pin.svg';
const ACTIVE_ICON_URL = 'img/pin-active.svg';

describe('Component: Map', () => {
  const city = {...CITIES[0], location: {...CITIES[0].location}};
  const offers = [makeFakeOfferPreview(), makeFakeOfferPreview(), makeFakeOfferPreview()];

  const getMarkerIcons = (container: HTMLElement) =>
    Array.from(container.querySelectorAll<HTMLImageElement>('.leaflet-marker-icon'))
      .map((marker) => marker.getAttribute('src'));

  it('should render map container with passed class', () => {
    const {container} = render(<Map className="cities__map" city={city} offers={offers} />);

    const map = container.querySelector('section');
    expect(map).toHaveClass('cities__map', 'map', 'leaflet-container');
  });

  it('should render marker for every offer', () => {
    const {container} = render(<Map className="cities__map" city={city} offers={offers} />);

    expect(getMarkerIcons(container)).toEqual([DEFAULT_ICON_URL, DEFAULT_ICON_URL, DEFAULT_ICON_URL]);
  });

  it('should highlight marker of active offer', () => {
    const {container} = render(
      <Map className="cities__map" city={city} offers={offers} activeOfferId={offers[1].id} />
    );

    expect(getMarkerIcons(container)).toEqual([DEFAULT_ICON_URL, ACTIVE_ICON_URL, DEFAULT_ICON_URL]);
  });

  it('should update markers when active offer changes', () => {
    const {container, rerender} = render(
      <Map className="cities__map" city={city} offers={offers} activeOfferId={offers[0].id} />
    );

    rerender(<Map className="cities__map" city={city} offers={offers} activeOfferId={null} />);

    expect(getMarkerIcons(container)).toEqual([DEFAULT_ICON_URL, DEFAULT_ICON_URL, DEFAULT_ICON_URL]);
  });
});
