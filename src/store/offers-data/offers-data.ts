import {createSlice} from '@reduxjs/toolkit';
import {NameSpace} from '../../const';
import {OfferPreview} from '../../types/offer';
import {fetchOffersAction} from '../api-actions';

type OffersData = {
  offers: OfferPreview[];
  isOffersLoading: boolean;
};

const initialState: OffersData = {
  offers: [],
  isOffersLoading: false,
};

export const offersData = createSlice({
  name: NameSpace.Offers,
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(fetchOffersAction.pending, (state) => {
        state.isOffersLoading = true;
      })
      .addCase(fetchOffersAction.fulfilled, (state, action) => {
        state.offers = action.payload;
        state.isOffersLoading = false;
      })
      .addCase(fetchOffersAction.rejected, (state) => {
        state.isOffersLoading = false;
      });
  },
});
