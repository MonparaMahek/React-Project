import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface loginauthState {
    isAuthenticated: boolean;
    user: {email: string, password: string} | null
}

const initialState: loginauthState = {
    isAuthenticated: false,
    user: null,
}

export const loginauthSlice = createSlice({
    name: 'loginauth',
    initialState,
    reducers: {
        login: (state, action: PayloadAction<{email: string, password: string}>) => {
            state.isAuthenticated = true;
            state.user = action.payload;
        },
        logout: (state) => {
            state.isAuthenticated = false;
            state.user = null;
        }
    }
})

export const { login, logout } = loginauthSlice.actions

export default loginauthSlice.reducer