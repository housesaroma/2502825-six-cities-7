import {Action} from '@reduxjs/toolkit';
import {configureMockStore} from '@jedmao/redux-mock-store';
import MockAdapter from 'axios-mock-adapter';
import thunk from 'redux-thunk';
import {APIRoute} from '../const';
import {createAPI} from '../services/api';
import {
  AppThunkDispatch,
  extractActionsTypes,
  makeFakeAuthInfo,
  makeFakeOffer,
  makeFakeOfferPreview,
  makeFakeReview,
} from '../test-mocks';
import {State} from '../types/state';
import {
  changeFavoriteStatusAction,
  checkAuthAction,
  fetchFavoritesAction,
  fetchNearbyOffersAction,
  fetchOfferAction,
  fetchOffersAction,
  fetchReviewsAction,
  postReviewAction,
} from './api-actions';

describe('Async actions', () => {
  const axios = createAPI();
  const mockAxiosAdapter = new MockAdapter(axios);
  const middleware = [thunk.withExtraArgument(axios)];
  const mockStoreCreator = configureMockStore<State, Action<string>, AppThunkDispatch>(middleware);
  let store: ReturnType<typeof mockStoreCreator>;

  beforeEach(() => {
    store = mockStoreCreator();
    mockAxiosAdapter.reset();
  });

  describe('fetchOffersAction', () => {
    it('should dispatch "fetchOffersAction.pending" and "fetchOffersAction.fulfilled" when server response 200', async () => {
      const offers = [makeFakeOfferPreview(), makeFakeOfferPreview()];
      mockAxiosAdapter.onGet(APIRoute.Offers).reply(200, offers);

      await store.dispatch(fetchOffersAction());

      const emittedActions = store.getActions();
      const fetchOffersActionFulfilled = emittedActions.at(1) as ReturnType<typeof fetchOffersAction.fulfilled>;

      expect(extractActionsTypes(emittedActions)).toEqual([
        fetchOffersAction.pending.type,
        fetchOffersAction.fulfilled.type,
      ]);
      expect(fetchOffersActionFulfilled.payload).toEqual(offers);
    });

    it('should dispatch "fetchOffersAction.pending" and "fetchOffersAction.rejected" when server response 500', async () => {
      mockAxiosAdapter.onGet(APIRoute.Offers).reply(500);

      await store.dispatch(fetchOffersAction());

      expect(extractActionsTypes(store.getActions())).toEqual([
        fetchOffersAction.pending.type,
        fetchOffersAction.rejected.type,
      ]);
    });
  });

  describe('fetchOfferAction', () => {
    it('should dispatch "fetchOfferAction.fulfilled" with offer when server response 200', async () => {
      const offer = makeFakeOffer();
      mockAxiosAdapter.onGet(`${APIRoute.Offers}/${offer.id}`).reply(200, offer);

      await store.dispatch(fetchOfferAction(offer.id));

      const emittedActions = store.getActions();
      const fetchOfferActionFulfilled = emittedActions.at(1) as ReturnType<typeof fetchOfferAction.fulfilled>;

      expect(extractActionsTypes(emittedActions)).toEqual([
        fetchOfferAction.pending.type,
        fetchOfferAction.fulfilled.type,
      ]);
      expect(fetchOfferActionFulfilled.payload).toEqual(offer);
    });

    it('should dispatch "fetchOfferAction.fulfilled" with null when server response 404', async () => {
      const offerId = 'unknown-id';
      mockAxiosAdapter.onGet(`${APIRoute.Offers}/${offerId}`).reply(404);

      await store.dispatch(fetchOfferAction(offerId));

      const emittedActions = store.getActions();
      const fetchOfferActionFulfilled = emittedActions.at(1) as ReturnType<typeof fetchOfferAction.fulfilled>;

      expect(extractActionsTypes(emittedActions)).toEqual([
        fetchOfferAction.pending.type,
        fetchOfferAction.fulfilled.type,
      ]);
      expect(fetchOfferActionFulfilled.payload).toBeNull();
    });

    it('should dispatch "fetchOfferAction.rejected" when server response 500', async () => {
      const offerId = 'some-id';
      mockAxiosAdapter.onGet(`${APIRoute.Offers}/${offerId}`).reply(500);

      await store.dispatch(fetchOfferAction(offerId));

      expect(extractActionsTypes(store.getActions())).toEqual([
        fetchOfferAction.pending.type,
        fetchOfferAction.rejected.type,
      ]);
    });
  });

  describe('fetchNearbyOffersAction', () => {
    it('should dispatch "fetchNearbyOffersAction.fulfilled" with nearby offers when server response 200', async () => {
      const offerId = 'some-id';
      const nearbyOffers = [makeFakeOfferPreview(), makeFakeOfferPreview()];
      mockAxiosAdapter.onGet(`${APIRoute.Offers}/${offerId}/nearby`).reply(200, nearbyOffers);

      await store.dispatch(fetchNearbyOffersAction(offerId));

      const emittedActions = store.getActions();
      const fetchNearbyOffersActionFulfilled = emittedActions.at(1) as ReturnType<typeof fetchNearbyOffersAction.fulfilled>;

      expect(extractActionsTypes(emittedActions)).toEqual([
        fetchNearbyOffersAction.pending.type,
        fetchNearbyOffersAction.fulfilled.type,
      ]);
      expect(fetchNearbyOffersActionFulfilled.payload).toEqual(nearbyOffers);
    });

    it('should dispatch "fetchNearbyOffersAction.rejected" when server response 500', async () => {
      const offerId = 'some-id';
      mockAxiosAdapter.onGet(`${APIRoute.Offers}/${offerId}/nearby`).reply(500);

      await store.dispatch(fetchNearbyOffersAction(offerId));

      expect(extractActionsTypes(store.getActions())).toEqual([
        fetchNearbyOffersAction.pending.type,
        fetchNearbyOffersAction.rejected.type,
      ]);
    });
  });

  describe('fetchReviewsAction', () => {
    it('should dispatch "fetchReviewsAction.fulfilled" with reviews when server response 200', async () => {
      const offerId = 'some-id';
      const reviews = [makeFakeReview(), makeFakeReview()];
      mockAxiosAdapter.onGet(`${APIRoute.Comments}/${offerId}`).reply(200, reviews);

      await store.dispatch(fetchReviewsAction(offerId));

      const emittedActions = store.getActions();
      const fetchReviewsActionFulfilled = emittedActions.at(1) as ReturnType<typeof fetchReviewsAction.fulfilled>;

      expect(extractActionsTypes(emittedActions)).toEqual([
        fetchReviewsAction.pending.type,
        fetchReviewsAction.fulfilled.type,
      ]);
      expect(fetchReviewsActionFulfilled.payload).toEqual(reviews);
    });

    it('should dispatch "fetchReviewsAction.rejected" when server response 500', async () => {
      const offerId = 'some-id';
      mockAxiosAdapter.onGet(`${APIRoute.Comments}/${offerId}`).reply(500);

      await store.dispatch(fetchReviewsAction(offerId));

      expect(extractActionsTypes(store.getActions())).toEqual([
        fetchReviewsAction.pending.type,
        fetchReviewsAction.rejected.type,
      ]);
    });
  });

  describe('postReviewAction', () => {
    const reviewData = {offerId: 'some-id', comment: 'Nice place', rating: 5};

    it('should send comment and rating and dispatch "postReviewAction.fulfilled" when server response 201', async () => {
      const review = makeFakeReview();
      mockAxiosAdapter.onPost(`${APIRoute.Comments}/${reviewData.offerId}`).reply(201, review);

      await store.dispatch(postReviewAction(reviewData));

      const emittedActions = store.getActions();
      const postReviewActionFulfilled = emittedActions.at(1) as ReturnType<typeof postReviewAction.fulfilled>;

      expect(extractActionsTypes(emittedActions)).toEqual([
        postReviewAction.pending.type,
        postReviewAction.fulfilled.type,
      ]);
      expect(postReviewActionFulfilled.payload).toEqual(review);
      expect(JSON.parse(mockAxiosAdapter.history.post[0].data as string)).toEqual({
        comment: reviewData.comment,
        rating: reviewData.rating,
      });
    });

    it('should dispatch "postReviewAction.rejected" when server response 400', async () => {
      mockAxiosAdapter.onPost(`${APIRoute.Comments}/${reviewData.offerId}`).reply(400);

      await store.dispatch(postReviewAction(reviewData));

      expect(extractActionsTypes(store.getActions())).toEqual([
        postReviewAction.pending.type,
        postReviewAction.rejected.type,
      ]);
    });
  });

  describe('checkAuthAction', () => {
    it('should dispatch "checkAuthAction.fulfilled" with user when server response 200', async () => {
      const authInfo = makeFakeAuthInfo();
      mockAxiosAdapter.onGet(APIRoute.Login).reply(200, authInfo);

      await store.dispatch(checkAuthAction());

      const emittedActions = store.getActions();
      const checkAuthActionFulfilled = emittedActions.at(1) as ReturnType<typeof checkAuthAction.fulfilled>;

      expect(extractActionsTypes(emittedActions)).toEqual([
        checkAuthAction.pending.type,
        checkAuthAction.fulfilled.type,
      ]);
      expect(checkAuthActionFulfilled.payload).toEqual(authInfo);
    });

    it('should dispatch "checkAuthAction.rejected" when server response 401', async () => {
      mockAxiosAdapter.onGet(APIRoute.Login).reply(401);

      await store.dispatch(checkAuthAction());

      expect(extractActionsTypes(store.getActions())).toEqual([
        checkAuthAction.pending.type,
        checkAuthAction.rejected.type,
      ]);
    });
  });

  describe('fetchFavoritesAction', () => {
    it('should dispatch "fetchFavoritesAction.fulfilled" with favorites when server response 200', async () => {
      const favorites = [{...makeFakeOfferPreview(), isFavorite: true}];
      mockAxiosAdapter.onGet(APIRoute.Favorite).reply(200, favorites);

      await store.dispatch(fetchFavoritesAction());

      const emittedActions = store.getActions();
      const fetchFavoritesActionFulfilled = emittedActions.at(1) as ReturnType<typeof fetchFavoritesAction.fulfilled>;

      expect(extractActionsTypes(emittedActions)).toEqual([
        fetchFavoritesAction.pending.type,
        fetchFavoritesAction.fulfilled.type,
      ]);
      expect(fetchFavoritesActionFulfilled.payload).toEqual(favorites);
    });

    it('should dispatch "fetchFavoritesAction.rejected" when server response 401', async () => {
      mockAxiosAdapter.onGet(APIRoute.Favorite).reply(401);

      await store.dispatch(fetchFavoritesAction());

      expect(extractActionsTypes(store.getActions())).toEqual([
        fetchFavoritesAction.pending.type,
        fetchFavoritesAction.rejected.type,
      ]);
    });
  });

  describe('changeFavoriteStatusAction', () => {
    it('should post status 1 and dispatch "changeFavoriteStatusAction.fulfilled" when adding to favorites', async () => {
      const offer = {...makeFakeOfferPreview(), isFavorite: true};
      mockAxiosAdapter.onPost(`${APIRoute.Favorite}/${offer.id}/1`).reply(201, offer);

      await store.dispatch(changeFavoriteStatusAction({offerId: offer.id, isFavorite: true}));

      const emittedActions = store.getActions();
      const changeFavoriteStatusActionFulfilled = emittedActions.at(1) as ReturnType<typeof changeFavoriteStatusAction.fulfilled>;

      expect(extractActionsTypes(emittedActions)).toEqual([
        changeFavoriteStatusAction.pending.type,
        changeFavoriteStatusAction.fulfilled.type,
      ]);
      expect(changeFavoriteStatusActionFulfilled.payload).toEqual(offer);
    });

    it('should post status 0 and dispatch "changeFavoriteStatusAction.fulfilled" when removing from favorites', async () => {
      const offer = makeFakeOfferPreview();
      mockAxiosAdapter.onPost(`${APIRoute.Favorite}/${offer.id}/0`).reply(200, offer);

      await store.dispatch(changeFavoriteStatusAction({offerId: offer.id, isFavorite: false}));

      expect(extractActionsTypes(store.getActions())).toEqual([
        changeFavoriteStatusAction.pending.type,
        changeFavoriteStatusAction.fulfilled.type,
      ]);
    });

    it('should dispatch "changeFavoriteStatusAction.rejected" when server response 401', async () => {
      const offerId = 'some-id';
      mockAxiosAdapter.onPost(`${APIRoute.Favorite}/${offerId}/1`).reply(401);

      await store.dispatch(changeFavoriteStatusAction({offerId, isFavorite: true}));

      expect(extractActionsTypes(store.getActions())).toEqual([
        changeFavoriteStatusAction.pending.type,
        changeFavoriteStatusAction.rejected.type,
      ]);
    });
  });
});
