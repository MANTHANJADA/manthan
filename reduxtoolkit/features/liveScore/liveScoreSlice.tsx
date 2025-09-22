import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    rawMessage: null,
    id: null,
    currBall: '0',
    filters: {
        team: '',
        inningId: '',
        commentry_type: "Full Commentary",
    }
}

const liveScoreSlice = createSlice({
    name: 'livescore',
    initialState,
    reducers: {

        setRawMessage: (state, action) => {
            state.rawMessage = action.payload
        },

        setId: (state, action) => {
            state.id = action.payload
        },

        setCurrBall: (state, action) => {
            state.currBall = action.payload
        },

        setFilters: (state, action) => {
            state.filters = {
                ...state.filters,
                ...action.payload
            }
        },
    }
})

export const { setRawMessage, setId, setCurrBall, setFilters } = liveScoreSlice.actions;
export default liveScoreSlice.reducer;