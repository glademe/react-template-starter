import {configureStore} from "@reduxjs/toolkit";
import HomeReducer from "@/store/modules/home/index.js";
import EntireReducer from "@/store/modules/entire/index.js";


const store = configureStore({
    reducer: {
        home: HomeReducer,
        entire: EntireReducer,
    }
});
export default store;