import { configureStore } from "@reduxjs/toolkit";
import loginauthReducer from '../auth/loginauthSlice';


const loginStore = configureStore({
    reducer: {
        loginauth: loginauthReducer
    }
})

export type RootState = ReturnType<typeof loginStore.getState>;
export default loginStore