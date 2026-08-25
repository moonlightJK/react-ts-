import { configureStore } from '@reduxjs/toolkit'
import authReducer from './slices/authSlice'
import permissionReducer from './slices/permissionSlice'
import userReducer from './slices/user'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    permissions: permissionReducer,
    user: userReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch