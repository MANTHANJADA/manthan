import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const initialState:any = null;

const citySlice = createSlice({
    name : 'citySlice',
    initialState,
    reducers : {
        setSelectedCity : (state, action : PayloadAction ) => {
            return action.payload
        }
    }
})

export const { setSelectedCity } = citySlice.actions;
export default citySlice.reducer;