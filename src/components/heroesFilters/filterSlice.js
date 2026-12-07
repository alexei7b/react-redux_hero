import { createSlice, createAsyncThunk, createEntityAdapter } from "@reduxjs/toolkit";
import { useHttp } from "../../hooks/http.hook";

const filterAdapter = createEntityAdapter({
    selectId: (filter) => filter.name
});
const initialState = filterAdapter.getInitialState({
    filtersLoadingStatus: 'idle',
    activeFilter: 'all'
})

console.log(initialState, ' --- initialState Filter');

export const fetchFilters = createAsyncThunk(
    'filter/fetchFilter',
    () => {
        const { request } = useHttp();
        return request('https://json-server-61r6.onrender.com/filters')

    })



const filtersSlice = createSlice({
    name: 'filters',
    initialState,
    reducers: {
        activeFilterChanged: (state, action) => {
            state.activeFilter = action.payload
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchFilters.pending, state => { state.filtersLoadingStatus = 'loading' })
            .addCase(fetchFilters.fulfilled, (state, action) => {
                state.filtersLoadingStatus = 'idle';
                filterAdapter.setAll(state, action.payload)
            })
            .addCase(fetchFilters.rejected, state => { state.filtersLoadingStatus = 'error' })
    }
})

// console.log(filtersSlice);

const { actions, reducer } = filtersSlice;
export default reducer;

export const { selectAll } = filterAdapter.getSelectors(state => state.filters);

export const {
    filtersFetching,
    filtersFetched,
    filtersFetchingError,
    activeFilterChanged
} = actions;