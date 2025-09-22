import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const initialState = null;

const userSlice = createSlice({
    name : 'userSlice',
    initialState,
    reducers : {
        setUser : (state, action : PayloadAction<any> ) => {
            return action.payload
        }
    }
})

export const { setUser } = userSlice.actions;
export default userSlice.reducer;