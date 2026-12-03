import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {CityName, DEFAULT_CITY, NameSpace} from '../../const';

type AppProcess = {
  city: CityName;
};

const initialState: AppProcess = {
  city: DEFAULT_CITY,
};

export const appProcess = createSlice({
  name: NameSpace.App,
  initialState,
  reducers: {
    changeCity: (state, action: PayloadAction<CityName>) => {
      state.city = action.payload;
    },
  },
});

export const {changeCity} = appProcess.actions;
