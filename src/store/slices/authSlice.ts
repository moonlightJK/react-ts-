import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import type { User } from '@/types'

interface AuthState {
  token: string | null
  user: User | null
  role: string | null
  loading: boolean
  error: string | null
}

const initialState: AuthState = {
  token: localStorage.getItem('token') || null,
  user: null,
  role: localStorage.getItem('role') || null,
  loading: false,
  error: null,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setAuth: (state, action: PayloadAction<{ token: string; role: string }>) => {
      state.token = action.payload.token
      state.role = action.payload.role
      localStorage.setItem('token', action.payload.token)
      localStorage.setItem('role', action.payload.role)
    },
    logout: (state) => {
      state.token = null
      state.user = null
      state.role = null
      localStorage.removeItem('token')
      localStorage.removeItem('username')
      localStorage.removeItem('role')
    },
  },
})

export const { setAuth, logout } = authSlice.actions
export default authSlice.reducer
