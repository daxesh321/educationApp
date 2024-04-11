import { combineReducers } from '@reduxjs/toolkit';
import usersReducer from './appState/user/slice';

const combinedReducers = combineReducers({
  usersReducer,
});

export default combinedReducers;
