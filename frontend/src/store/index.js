import { configureStore } from '@reduxjs/toolkit';
import vendorReducer from './slices/vendorSlice';
import authReducer from './slices/authSlice';

export const store = configureStore({
  reducer: {
    vendors: vendorReducer,
    auth: authReducer,
  },
});

export default store;
