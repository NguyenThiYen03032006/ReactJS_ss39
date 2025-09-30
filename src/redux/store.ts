import { configureStore } from "@reduxjs/toolkit";
import productReducer from'../redux/productSilce'
export const store= configureStore({
    reducer:{
        product:productReducer
    }
})
export type RootState=ReturnType<typeof store.getState>
export type AppDispatch= typeof store.dispatch