import { createSlice } from "@reduxjs/toolkit";

const  productsSlice = createSlice({
    initialState: [],
    name: "products",
    reducers: {
        addToCart:(state, action) => {
            return{...state}
        }
    }
})
export default productsSlice.reducer
export const {addToCart} = productsSlice.actions;