import {configureStore,createSlice} from "@reduxjs/toolkit";
import offerSlice from "./offerSlice";

const redbusStore = configureStore({
    reducer: {offers:offerSlice.reducer}
});

export default redbusStore;