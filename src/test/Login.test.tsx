import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { Provider } from 'react-redux'
import { configureStore } from '@reduxjs/toolkit'
import authReducer from '@/store/slices/authSlice'
import Login from '@/pages/Login'

function renderLogin() {
  const store = configureStore({
    reducer: { auth: authReducer },
  })

  render(
    <Provider store={store}>
      <MemoryRouter>
        <Login />
      </MemoryRouter>
    </Provider>
  )

  return store
}

describe('Login 登录页', () => {
  it('渲染登录表单', () => {
    renderLogin()
    expect(screen.getByText('后台管理系统')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('请输入用户名')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('请输入密码')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /登.*录/i })).toBeInTheDocument()
  })

  it('用户名为空时显示验证错误', async () => {
    renderLogin()
    const btn = screen.getByRole('button', { name: /登.*录/i })
    await userEvent.click(btn)
    expect(await screen.findByText(/用户/)).toBeInTheDocument()
  })

  it('密码少于6位时显示验证错误', async () => {
    renderLogin()
    await userEvent.type(screen.getByPlaceholderText('请输入用户名'), 'testuser')
    await userEvent.type(screen.getByPlaceholderText('请输入密码'), '12345')
    await userEvent.click(screen.getByRole('button', { name: /登.*录/i }))
    expect(await screen.findByText(/密码/)).toBeInTheDocument()
  })
})
