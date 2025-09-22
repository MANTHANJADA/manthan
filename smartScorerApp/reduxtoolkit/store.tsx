import { configureStore } from "@reduxjs/toolkit";
import liveScoreReducer from './features/liveScore/liveScoreSlice';
import cityReducer from './features/selectCity/citySlice';
import countryReducer from './features/selectCountry/countrySlice';
import userReducer from './features/user/userSlice';

export const store = configureStore({
    reducer : {
        selectCountry : countryReducer,
        selectCity : cityReducer,
        user : userReducer,
        liveScore : liveScoreReducer
    },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch;