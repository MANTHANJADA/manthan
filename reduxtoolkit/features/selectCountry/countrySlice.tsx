import { createSlice, PayloadAction } from "@reduxjs/toolkit";



const initialState:any = null

const countrySlice = createSlice({
    name : 'countrySlice',
    initialState,
    reducers : {
        setSelectedCountry : (state, action : PayloadAction<any>) => {
            return action.payload
        }
    }
})

export const { setSelectedCountry } = countrySlice.actions;
export default countrySlice.reducer;