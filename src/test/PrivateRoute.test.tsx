import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import { Provider } from 'react-redux'
import { configureStore } from '@reduxjs/toolkit'
import authReducer from '@/store/slices/authSlice'
import PrivateRoute from '@/components/PrivateRoute'

function renderWithAuth(initialToken: string | null, initialRole: string | null, route: string) {
  localStorage.clear()
  if (initialToken) {
    localStorage.setItem('token', initialToken)
  }
  if (initialRole) {
    localStorage.setItem('role', initialRole)
  }

  const store = configureStore({
    reducer: { auth: authReducer },
    preloadedState: {
      auth: {
        token: initialToken,
        user: null,
        role: initialRole,
        loading: false,
        error: null,
      },
    },
  })

  render(
    <Provider store={store}>
      <MemoryRouter initialEntries={[route]}>
        <Routes>
          <Route path="/login" element={<div>Login Page</div>} />
          <Route path="/forbidden" element={<div>403 Forbidden</div>} />
          <Route element={<PrivateRoute />}>
            <Route path="/users" element={<div>User Management</div>} />
            <Route path="/profile" element={<div>Profile Page</div>} />
          </Route>
        </Routes>
      </MemoryRouter>
    </Provider>
  )

  return store
}

describe('PrivateRoute 路由守卫', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('未登录访问 /users → 重定向到 /login', () => {
    renderWithAuth(null, null, '/users')
    expect(screen.getByText('Login Page')).toBeInTheDocument()
  })

  it('普通用户访问 /users → 重定向到 /forbidden', () => {
    renderWithAuth('token-abc', '普通用户', '/users')
    expect(screen.getByText('403 Forbidden')).toBeInTheDocument()
  })

  it('管理员访问 /users → 正常显示', () => {
    renderWithAuth('token-abc', '管理员', '/users')
    expect(screen.getByText('User Management')).toBeInTheDocument()
  })

  it('普通用户访问 /profile → 正常显示（无限制路由）', () => {
    renderWithAuth('token-abc', '普通用户', '/profile')
    expect(screen.getByText('Profile Page')).toBeInTheDocument()
  })
})
