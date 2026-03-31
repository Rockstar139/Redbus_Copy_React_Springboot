import { fetchSearchApi } from "../api/searchApi";
import { searchResultActions } from "./searchResultSlice";

export const fetchSearchResults = (filters) => async (dispatch) => {
  try {
    dispatch(searchResultActions.setLoading(true));

    const data = await fetchSearchApi(filters);

    dispatch(searchResultActions.setResults(data));
  } catch (error) {
    dispatch(searchResultActions.setError(error.message));
  } finally {
    dispatch(searchResultActions.setLoading(false));
  }
};