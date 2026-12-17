import {makeFakeOfferPreview} from '../../test-mocks';
import {
  changeFavoriteStatusAction,
  fetchFavoritesAction,
  fetchOffersAction,
  logoutAction,
} from '../api-actions';
import {offersData} from './offers-data';

describe('OffersData Slice', () => {
  const initialState = {
    offers: [],
    isOffersLoading: false,
  };

  it('should return initial state with empty action', () => {
    const emptyAction = {type: ''};

    const result = offersData.reducer(undefined, emptyAction);

    expect(result).toEqual(initialState);
  });

  it('should return current state with empty action', () => {
    const emptyAction = {type: ''};
    const state = {offers: [makeFakeOfferPreview()], isOffersLoading: true};

    const result = offersData.reducer(state, emptyAction);

    expect(result).toEqual(state);
  });

  it('should set "isOffersLoading" to "true" with "fetchOffersAction.pending"', () => {
    const result = offersData.reducer(initialState, {type: fetchOffersAction.pending.type});

    expect(result.isOffersLoading).toBe(true);
  });

  it('should set offers and "isOffersLoading" to "false" with "fetchOffersAction.fulfilled"', () => {
    const offers = [makeFakeOfferPreview(), makeFakeOfferPreview()];
    const state = {offers: [], isOffersLoading: true};
    const expectedState = {offers, isOffersLoading: false};

    const result = offersData.reducer(state, {type: fetchOffersAction.fulfilled.type, payload: offers});

    expect(result).toEqual(expectedState);
  });

  it('should set "isOffersLoading" to "false" with "fetchOffersAction.rejected"', () => {
    const state = {offers: [], isOffersLoading: true};

    const result = offersData.reducer(state, {type: fetchOffersAction.rejected.type});

    expect(result.isOffersLoading).toBe(false);
  });

  it('should mark favorite offers with "fetchFavoritesAction.fulfilled"', () => {
    const favoriteOffer = makeFakeOfferPreview();
    const otherOffer = {...makeFakeOfferPreview(), isFavorite: true};
    const state = {offers: [favoriteOffer, otherOffer], isOffersLoading: false};

    const result = offersData.reducer(state, {
      type: fetchFavoritesAction.fulfilled.type,
      payload: [{...favoriteOffer, isFavorite: true}],
    });

    expect(result.offers[0].isFavorite).toBe(true);
    expect(result.offers[1].isFavorite).toBe(false);
  });

  it('should update offer favorite status with "changeFavoriteStatusAction.fulfilled"', () => {
    const offer = makeFakeOfferPreview();
    const state = {offers: [offer], isOffersLoading: false};

    const result = offersData.reducer(state, {
      type: changeFavoriteStatusAction.fulfilled.type,
      payload: {...offer, isFavorite: true},
    });

    expect(result.offers[0].isFavorite).toBe(true);
  });

  it('should reset favorite status of all offers with "logoutAction.fulfilled"', () => {
    const state = {
      offers: [{...makeFakeOfferPreview(), isFavorite: true}, {...makeFakeOfferPreview(), isFavorite: true}],
      isOffersLoading: false,
    };

    const result = offersData.reducer(state, {type: logoutAction.fulfilled.type});

    expect(result.offers.every(({isFavorite}) => !isFavorite)).toBe(true);
  });

  it('should reset favorite status of all offers with "logoutAction.rejected"', () => {
    const state = {
      offers: [{...makeFakeOfferPreview(), isFavorite: true}],
      isOffersLoading: false,
    };

    const result = offersData.reducer(state, {type: logoutAction.rejected.type});

    expect(result.offers[0].isFavorite).toBe(false);
  });
});
