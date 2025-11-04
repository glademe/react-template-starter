import {createSlice, createAsyncThunk} from "@reduxjs/toolkit";
import {getGoodsPriceInfo} from "@/services/index.js";

export const fetchHomeDataAction = createAsyncThunk("fetchdata", async (payload,{dispatch}) => {

   await getGoodsPriceInfo().then((res) => {
       console.log(res)
        dispatch(changeGoodsPriceInfoAction(res))
    })
})




const homeSlice = createSlice({
    name: "home",
    initialState: {
        goodPriceInfo: {}
    },
    reducers: {
        changeGoodsPriceInfoAction(state, {payload}) {
            state.goodsPriceInfo = payload;
        }
    }
})

export const {changeGoodsPriceInfoAction} = homeSlice.actions
export default homeSlice.reducer