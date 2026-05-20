import { describe, it, expect } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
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

  const result = render(
    <Provider store={store}>
      <MemoryRouter>
        <Login />
      </MemoryRouter>
    </Provider>
  )

  return { ...result, store }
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
    const { container } = renderLogin()
    await userEvent.click(screen.getByRole('button', { name: /登.*录/i }))

    // Ant Design 表单校验失败时会给 Form.Item 加 ant-form-item-has-error 类
    await waitFor(() => {
      const errorItems = container.querySelectorAll('.ant-form-item-has-error')
      expect(errorItems.length).toBeGreaterThan(0)
    })
  })

  it('密码少于6位时显示验证错误', async () => {
    const { container } = renderLogin()
    await userEvent.type(screen.getByPlaceholderText('请输入用户名'), 'testuser')
    await userEvent.type(screen.getByPlaceholderText('请输入密码'), '12345')
    await userEvent.click(screen.getByRole('button', { name: /登.*录/i }))

    await waitFor(() => {
      const errorItems = container.querySelectorAll('.ant-form-item-has-error')
      expect(errorItems.length).toBeGreaterThan(0)
    })
  })
})
