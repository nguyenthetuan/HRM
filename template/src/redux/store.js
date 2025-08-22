import { configureStore, combineReducers } from '@reduxjs/toolkit';
import { persistStore, persistReducer } from 'redux-persist';
import { MMKV } from 'react-native-mmkv';
import counterReducer from './slices/counterSlices';

// Tạo instance MMKV
const mmkvStorage = new MMKV();

// Adapter cho redux-persist
const reduxMMKVStorage = {
  setItem: (key, value) => {
    mmkvStorage.set(key, value);
    return Promise.resolve(true);
  },
  getItem: (key) => {
    const value = mmkvStorage.getString(key);
    return Promise.resolve(value);
  },
  removeItem: (key) => {
    mmkvStorage.delete(key);
    return Promise.resolve();
  },
};

const persistConfig = {
  key: 'root',
  storage: reduxMMKVStorage,
  version: 1,
  blacklist: [], // không lưu
  whitelist: [], // chỉ lưu
};

const rootReducer = combineReducers({
  counter: counterReducer,
  // thêm slice khác ở đây nếu có
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export const persistor = persistStore(store);
