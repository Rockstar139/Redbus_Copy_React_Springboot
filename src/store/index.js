import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { offerSlice, whatsNewSlice, offersPageSlice } from "./cardSlice";
import locationSlice from "./location";
import searchResultSlice from "./searchResultSlice";
import {busStateSlice, trainStateSlice, prevPageStateSlice} from "./state";

import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/es/storage";


const rootReducer = combineReducers({
  busState: busStateSlice.reducer,
  trainState: trainStateSlice.reducer,
  offers: offerSlice.reducer,
  whatsNew: whatsNewSlice.reducer,
  offersPage: offersPageSlice.reducer,
  locations: locationSlice.reducer,
  results: searchResultSlice.reducer,
  prevPage: prevPageStateSlice.reducer,
});

const persistConfig = {
  key: "root",
  storage,
  whitelist: ["busState","trainState","prevPage"],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const redbusStore = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export const persistor = persistStore(redbusStore);