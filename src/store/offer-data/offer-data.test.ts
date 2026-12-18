import {makeFakeOffer, makeFakeOfferPreview, makeFakeReview} from '../../test-mocks';
import {
  changeFavoriteStatusAction,
  fetchNearbyOffersAction,
  fetchOfferAction,
  fetchReviewsAction,
  postReviewAction,
} from '../api-actions';
import {offerData} from './offer-data';

describe('OfferData Slice', () => {
  const initialState = {
    offer: null,
    isOfferLoading: false,
    isOfferNotFound: false,
    hasOfferError: false,
    nearbyOffers: [],
    reviews: [],
  };

  it('should return initial state with empty action', () => {
    const emptyAction = {type: ''};

    const result = offerData.reducer(undefined, emptyAction);

    expect(result).toEqual(initialState);
  });

  it('should return current state with empty action', () => {
    const emptyAction = {type: ''};
    const state = {...initialState, offer: makeFakeOffer(), reviews: [makeFakeReview()]};

    const result = offerData.reducer(state, emptyAction);

    expect(result).toEqual(state);
  });

  it('should reset offer and set "isOfferLoading" to "true" with "fetchOfferAction.pending"', () => {
    const state = {...initialState, offer: makeFakeOffer(), isOfferNotFound: true, hasOfferError: true};
    const expectedState = {...initialState, isOfferLoading: true};

    const result = offerData.reducer(state, {type: fetchOfferAction.pending.type});

    expect(result).toEqual(expectedState);
  });

  it('should set offer with "fetchOfferAction.fulfilled"', () => {
    const offer = makeFakeOffer();
    const state = {...initialState, isOfferLoading: true};
    const expectedState = {...initialState, offer};

    const result = offerData.reducer(state, {type: fetchOfferAction.fulfilled.type, payload: offer});

    expect(result).toEqual(expectedState);
  });

  it('should set "isOfferNotFound" to "true" with "fetchOfferAction.fulfilled" and null payload', () => {
    const state = {...initialState, isOfferLoading: true};
    const expectedState = {...initialState, isOfferNotFound: true};

    const result = offerData.reducer(state, {type: fetchOfferAction.fulfilled.type, payload: null});

    expect(result).toEqual(expectedState);
  });

  it('should set "isOfferLoading" to "false" and "hasOfferError" to "true" with "fetchOfferAction.rejected"', () => {
    const state = {...initialState, isOfferLoading: true};
    const expectedState = {...initialState, hasOfferError: true};

    const result = offerData.reducer(state, {type: fetchOfferAction.rejected.type});

    expect(result).toEqual(expectedState);
  });

  it('should clear nearby offers with "fetchNearbyOffersAction.pending"', () => {
    const state = {...initialState, nearbyOffers: [makeFakeOfferPreview()]};

    const result = offerData.reducer(state, {type: fetchNearbyOffersAction.pending.type});

    expect(result.nearbyOffers).toEqual([]);
  });

  it('should set nearby offers with "fetchNearbyOffersAction.fulfilled"', () => {
    const nearbyOffers = [makeFakeOfferPreview(), makeFakeOfferPreview()];

    const result = offerData.reducer(initialState, {type: fetchNearbyOffersAction.fulfilled.type, payload: nearbyOffers});

    expect(result.nearbyOffers).toEqual(nearbyOffers);
  });

  it('should clear reviews with "fetchReviewsAction.pending"', () => {
    const state = {...initialState, reviews: [makeFakeReview()]};

    const result = offerData.reducer(state, {type: fetchReviewsAction.pending.type});

    expect(result.reviews).toEqual([]);
  });

  it('should set reviews with "fetchReviewsAction.fulfilled"', () => {
    const reviews = [makeFakeReview(), makeFakeReview()];

    const result = offerData.reducer(initialState, {type: fetchReviewsAction.fulfilled.type, payload: reviews});

    expect(result.reviews).toEqual(reviews);
  });

  it('should add review with "postReviewAction.fulfilled"', () => {
    const review = makeFakeReview();
    const newReview = makeFakeReview();
    const state = {...initialState, reviews: [review]};

    const result = offerData.reducer(state, {type: postReviewAction.fulfilled.type, payload: newReview});

    expect(result.reviews).toEqual([review, newReview]);
  });

  it('should update favorite status of offer and nearby offer with "changeFavoriteStatusAction.fulfilled"', () => {
    const offer = makeFakeOffer();
    const nearbyOffer = makeFakeOfferPreview();
    const otherNearbyOffer = makeFakeOfferPreview();
    const state = {...initialState, offer, nearbyOffers: [nearbyOffer, otherNearbyOffer]};

    const offerResult = offerData.reducer(state, {
      type: changeFavoriteStatusAction.fulfilled.type,
      payload: {...makeFakeOfferPreview(), id: offer.id, isFavorite: true},
    });
    const nearbyResult = offerData.reducer(state, {
      type: changeFavoriteStatusAction.fulfilled.type,
      payload: {...nearbyOffer, isFavorite: true},
    });

    expect(offerResult.offer?.isFavorite).toBe(true);
    expect(nearbyResult.nearbyOffers[0].isFavorite).toBe(true);
    expect(nearbyResult.nearbyOffers[1].isFavorite).toBe(false);
  });
});
