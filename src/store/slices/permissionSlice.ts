import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'

// 菜单权限项类型
export interface PermissionItem {
  id: string
  name: string
  path: string
  icon: string
  parentId: string | null
  sort: number
  status: 'active' | 'inactive'
}

interface PermissionState {
  permissions: PermissionItem[]
  loading: boolean
  error: string | null
}

const initialState: PermissionState = {
  permissions: [
    {
      id: '1',
      name: '首页数据看板',
      path: '/',
      icon: 'DashboardOutlined',
      parentId: null,
      sort: 1,
      status: 'active'
    },
    {
      id: '2',
      name: '用户管理',
      path: '/users',
      icon: 'UserOutlined',
      parentId: null,
      sort: 2,
      status: 'active'
    },
    {
      id: '3',
      name: '菜单/权限管理',
      path: '/permission',
      icon: 'SafetyCertificateOutlined',
      parentId: null,
      sort: 3,
      status: 'active'
    },
    {
      id: '4',
      name: '个人中心',
      path: '/profile',
      icon: 'UserOutlined',
      parentId: null,
      sort: 4,
      status: 'active'
    },
    {
      id: '5',
      name: '系统设置',
      path: '/settings',
      icon: 'SettingOutlined',
      parentId: null,
      sort: 5,
      status: 'active'
    }
  ],
  loading: false,
  error: null,
}

// 新增菜单
export const addPermission = createAsyncThunk(
  'permissions/add',
  async (permission: Omit<PermissionItem, 'id'>, { getState }) => {
    // 模拟 API 调用
    return new Promise<PermissionItem>((resolve) => {
      setTimeout(() => {
        const state = getState() as { permissions: PermissionState }
        const newId = String(Math.max(...state.permissions.permissions.map(p => parseInt(p.id))) + 1)
        resolve({
          id: newId,
          ...permission
        })
      }, 300)
    })
  }
)

// 更新菜单
export const updatePermission = createAsyncThunk(
  'permissions/update',
  async ({ id, updates }: { id: string; updates: Partial<PermissionItem> }) => {
    // 模拟 API 调用
    return new Promise<{ id: string; updates: Partial<PermissionItem> }>((resolve) => {
      setTimeout(() => {
        resolve({ id, updates })
      }, 300)
    })
  }
)

// 删除菜单
export const deletePermission = createAsyncThunk(
  'permissions/delete',
  async (id: string) => {
    // 模拟 API 调用
    return new Promise<string>((resolve) => {
      setTimeout(() => {
        resolve(id)
      }, 300)
    })
  }
)

const permissionSlice = createSlice({
  name: 'permissions',
  initialState,
  reducers: {
    // 同步操作：切换状态
    togglePermissionStatus: (state, action: PayloadAction<string>) => {
      const permission = state.permissions.find(p => p.id === action.payload)
      if (permission) {
        permission.status = permission.status === 'active' ? 'inactive' : 'active'
      }
    },
  },
  extraReducers: (builder) => {
    builder
      // 新增菜单
      .addCase(addPermission.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(addPermission.fulfilled, (state, action) => {
        state.loading = false
        state.permissions.push(action.payload)
        state.permissions.sort((a, b) => a.sort - b.sort)
      })
      .addCase(addPermission.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message || null
      })
      // 更新菜单
      .addCase(updatePermission.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(updatePermission.fulfilled, (state, action) => {
        state.loading = false
        const index = state.permissions.findIndex(p => p.id === action.payload.id)
        if (index !== -1) {
          state.permissions[index] = {
            ...state.permissions[index],
            ...action.payload.updates
          }
        }
      })
      .addCase(updatePermission.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message || null
      })
      // 删除菜单
      .addCase(deletePermission.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(deletePermission.fulfilled, (state, action) => {
        state.loading = false
        state.permissions = state.permissions.filter(p => p.id !== action.payload)
      })
      .addCase(deletePermission.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message || null
      })
  },
})

export const { togglePermissionStatus } = permissionSlice.actions
export default permissionSlice.reducer
