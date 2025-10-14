// import { createAsyncThunk } from "@reduxjs/toolkit";
import {createAsyncThunk, createSlice} from '@reduxjs/toolkit'
 export const fetcProduct=createAsyncThunk('product', async()=>{
    const resp= await fetch('https://dummyjson.com/products');
    const jsonResp= await resp.json();
    return jsonResp.products
})
const initialState={
    item:[],
    status:undefined,
    error:null
}

const productSlice=createSlice({
    name:'productSlice',
    initialState,
    extraReducers:(builder)=>{
builder.addCase(fetcProduct.fulfilled,(state,action)=>{
    state.status="succeeded",
    state.item=action.payload
})
    }

})
export default productSlice.reducer;