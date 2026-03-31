import { createSlice } from "@reduxjs/toolkit";
// import config from "../config";

const formatDateYYYYMMDD = (date) => {
  if (date == "") date = new Date();
  return date.toISOString().split("T")[0];
};

const initialValue = {
  page:"",
  txtFrom: "",
  txtTo: "",
  dateOfJourney: formatDateYYYYMMDD(new Date()),
};

export const busStateSlice = createSlice({
  name: "bus",
  initialState: initialValue,
  reducers: {
    setValues: (state, action) => {
      return action.payload;
    },
    setValuesBlank: (state, action) => {
      return {
        page: "",
        txtFrom: "",
        txtTo: "",
        dateOfJourney: new Date(),
      };
    },
  },
});

export const trainStateSlice = createSlice({
  name: "train",
  initialState: initialValue,
  reducers: {
    setValues: (state, action) => {
      return action.payload;
    },
    setValuesBlank: (state, action) => {
      return {
        page: "",
        txtFrom: "",
        txtTo: "",
        dateOfJourney: new Date(),
      };
    },
  },
});

export const prevPageStateSlice = createSlice({
  name: "prevPage",
  initialState: "",
  reducers: {
    setValue: (state, action) => {
      return action.payload;
    },
    setValueBlank: (state, action) => {
      return "";
    },
  },
});
export const busStateActions = busStateSlice.actions;
export const trainStateActions = trainStateSlice.actions;
export const prevPageActions = prevPageStateSlice.actions;
