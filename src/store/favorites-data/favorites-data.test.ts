import {makeFakeOfferPreview} from '../../test-mocks';
import {changeFavoriteStatusAction, fetchFavoritesAction, logoutAction} from '../api-actions';
import {favoritesData} from './favorites-data';

describe('FavoritesData Slice', () => {
  const initialState = {
    favorites: [],
    isFavoritesLoading: false,
    hasFavoritesError: false,
  };

  it('should return initial state with empty action', () => {
    const emptyAction = {type: ''};

    const result = favoritesData.reducer(undefined, emptyAction);

    expect(result).toEqual(initialState);
  });

  it('should return current state with empty action', () => {
    const emptyAction = {type: ''};
    const state = {favorites: [makeFakeOfferPreview()], isFavoritesLoading: true, hasFavoritesError: false};

    const result = favoritesData.reducer(state, emptyAction);

    expect(result).toEqual(state);
  });

  it('should set "isFavoritesLoading" to "true" with "fetchFavoritesAction.pending"', () => {
    const result = favoritesData.reducer(initialState, {type: fetchFavoritesAction.pending.type});

    expect(result.isFavoritesLoading).toBe(true);
  });

  it('should set favorites and "isFavoritesLoading" to "false" with "fetchFavoritesAction.fulfilled"', () => {
    const favorites = [{...makeFakeOfferPreview(), isFavorite: true}];
    const state = {favorites: [], isFavoritesLoading: true, hasFavoritesError: false};
    const expectedState = {favorites, isFavoritesLoading: false, hasFavoritesError: false};

    const result = favoritesData.reducer(state, {type: fetchFavoritesAction.fulfilled.type, payload: favorites});

    expect(result).toEqual(expectedState);
  });

  it('should set "isFavoritesLoading" to "false" with "fetchFavoritesAction.rejected"', () => {
    const state = {favorites: [], isFavoritesLoading: true, hasFavoritesError: false};

    const result = favoritesData.reducer(state, {type: fetchFavoritesAction.rejected.type});

    expect(result.isFavoritesLoading).toBe(false);
    expect(result.hasFavoritesError).toBe(true);
  });

  it('should reset "hasFavoritesError" with "fetchFavoritesAction.pending"', () => {
    const state = {favorites: [], isFavoritesLoading: false, hasFavoritesError: true};

    const result = favoritesData.reducer(state, {type: fetchFavoritesAction.pending.type});

    expect(result.hasFavoritesError).toBe(false);
  });

  it('should add offer to favorites with "changeFavoriteStatusAction.fulfilled"', () => {
    const offer = {...makeFakeOfferPreview(), isFavorite: true};

    const result = favoritesData.reducer(initialState, {type: changeFavoriteStatusAction.fulfilled.type, payload: offer});

    expect(result.favorites).toEqual([offer]);
  });

  it('should remove offer from favorites with "changeFavoriteStatusAction.fulfilled"', () => {
    const offer = {...makeFakeOfferPreview(), isFavorite: true};
    const otherOffer = {...makeFakeOfferPreview(), isFavorite: true};
    const state = {favorites: [offer, otherOffer], isFavoritesLoading: false, hasFavoritesError: false};

    const result = favoritesData.reducer(state, {
      type: changeFavoriteStatusAction.fulfilled.type,
      payload: {...offer, isFavorite: false},
    });

    expect(result.favorites).toEqual([otherOffer]);
  });

  it('should clear favorites with "logoutAction.fulfilled"', () => {
    const state = {favorites: [makeFakeOfferPreview()], isFavoritesLoading: false, hasFavoritesError: false};

    const result = favoritesData.reducer(state, {type: logoutAction.fulfilled.type});

    expect(result.favorites).toEqual([]);
  });

  it('should clear favorites with "logoutAction.rejected"', () => {
    const state = {favorites: [makeFakeOfferPreview()], isFavoritesLoading: false, hasFavoritesError: false};

    const result = favoritesData.reducer(state, {type: logoutAction.rejected.type});

    expect(result.favorites).toEqual([]);
  });
});
