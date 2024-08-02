import EncryptedStorage from 'react-native-encrypted-storage';
import { configureStore } from '@reduxjs/toolkit';
import { persistReducer, persistStore } from 'redux-persist';
import createSagaMiddleware, { SagaMiddleware } from 'redux-saga';
import combinedReducers from './rootReducer';
import rootSaga from './rootSaga';

// Create Saga Middleware
const sagaMiddleware: SagaMiddleware<object> = createSagaMiddleware();

// Persist Configuration
const persistConfig = {
  key: 'root',
  storage: EncryptedStorage,
  blacklist:['loaderWrapperSlice']
};

// Create Persisted Reducer
const persistedReducer = persistReducer(persistConfig, combinedReducers);

// Configure Store
export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware)=>  getDefaultMiddleware({serializableCheck:false}).concat(sagaMiddleware)// Include default middleware along with Saga middleware
});

// Persistor
export const persistor = persistStore(store);

// Run Saga
sagaMiddleware.run(rootSaga);

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
