import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

type Table = {
  id: number;
  UserID: number;
  name: string;
  created_at: string;
};

interface TablesState {
  items: Table[];
}

const savedTables = localStorage.getItem('tables');
const initialState: TablesState = {
  items: savedTables ? JSON.parse(savedTables) : [],
};

const tablesSlice = createSlice({
  name: 'tables',
  initialState,
  reducers: {
    setTables: (state, action: PayloadAction<Table[]>) => {
      state.items = action.payload;
      localStorage.setItem('tables', JSON.stringify(state.items));
    },
    addTable: (state, action: PayloadAction<Table>) => {
      state.items.push(action.payload);
      localStorage.setItem('tables', JSON.stringify(state.items));
    },
  },
});

export const { setTables, addTable } = tablesSlice.actions;
export default tablesSlice.reducer;
