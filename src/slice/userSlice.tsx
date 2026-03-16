import { createSlice } from '@reduxjs/toolkit';

interface IUserSlice {
  userAllData: object;
  accessToken: string;
}

const initialState: IUserSlice = {
  userAllData: {},
  accessToken: '',
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUserAllData(state, action) {
      state.userAllData = action?.payload;
    },
    setAccessToken(state, action) {
      state.accessToken = action.payload;
    },

    //clear all data
    resetUserState: () => initialState,
  },
});

export const { setUserAllData, setAccessToken, resetUserState } =
  userSlice.actions;

export default userSlice.reducer;
