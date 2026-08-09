import { createSlice } from '@reduxjs/toolkit'

// Search slice: holds the current search query shared across the app.
const searchSlice = createSlice({
  name: 'search',
  initialState: {
    query: '',
  },
  reducers: {
    // Updates the search query as the user types.
    setSearchQuery: (state, action) => {
      state.query = action.payload
    },
    // Resets the search query back to empty.
    clearSearch: (state) => {
      state.query = ''
    },
  },
})

export const { setSearchQuery, clearSearch } = searchSlice.actions

// Selector: exposes the current search query to components.
export const selectSearchQuery = (state) => state.search.query

export default searchSlice.reducer