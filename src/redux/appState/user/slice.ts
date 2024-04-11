import { createSlice } from '@reduxjs/toolkit';
import { SLICE_NAME } from '@redux/rootSliceName';
interface UserInitialState {
  data: any;
  isLoading: boolean;
  errors: string;
}

const usersInitialState: UserInitialState = {
  data: null,
  isLoading: false,
  errors: '',
};

export const usersSlice = createSlice({
  name: SLICE_NAME.USERS,
  initialState: usersInitialState,
  reducers: {
    getUserDataAction: state => {
      state.isLoading = true;
      state.errors = '';
    },
    setUserDataAction: (state, action) => {
      state.isLoading = false;
      state.data = action.payload;
    },
    setUserErrorAction: (state, action) => {
      state.isLoading = false;
      state.errors = action.payload?.error;
    },
  },
});
export const { getUserDataAction, setUserDataAction, setUserErrorAction } =
  usersSlice.actions;
export default usersSlice.reducer;
