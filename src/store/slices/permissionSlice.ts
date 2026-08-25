import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import type { MenuPermissionItem } from '@/types'
import {
  getPermissionsAPI,
  addPermissionAPI,
  updatePermissionAPI,
  deletePermissionAPI,
} from '@/API/aois'

interface PermissionState {
  permissions: MenuPermissionItem[]
  loading: boolean
  error: string | null
}

const initialState: PermissionState = {
  permissions: [
    { id: '1', name: '首页数据看板', path: '/', icon: 'DashboardOutlined', parentId: null, sort: 1, status: 'active' },
    { id: '2', name: '用户管理', path: '/users', icon: 'UserOutlined', parentId: null, sort: 2, status: 'active' },
    { id: '3', name: '菜单/权限管理', path: '/permission', icon: 'SafetyCertificateOutlined', parentId: null, sort: 3, status: 'active' },
    { id: '4', name: '个人中心', path: '/profile', icon: 'UserOutlined', parentId: null, sort: 4, status: 'active' },
    { id: '5', name: '系统设置', path: '/settings', icon: 'SettingOutlined', parentId: null, sort: 5, status: 'active' },
  ],
  loading: false,
  error: null,
}

export const fetchPermissions = createAsyncThunk(
  'permissions/fetch',
  async () => {
    const res = await getPermissionsAPI()
    return res.data
  }
)

export const addPermission = createAsyncThunk(
  'permissions/add',
  async (permission: Omit<MenuPermissionItem, 'id'>) => {
    const res = await addPermissionAPI(permission)
    return res.data
  }
)

export const updatePermission = createAsyncThunk(
  'permissions/update',
  async ({ id, updates }: { id: string; updates: Partial<MenuPermissionItem> }) => {
    const res = await updatePermissionAPI(id, updates)
    return res.data
  }
)

export const deletePermission = createAsyncThunk(
  'permissions/delete',
  async (id: string) => {
    await deletePermissionAPI(id)
    return id
  }
)

const permissionSlice = createSlice({
  name: 'permissions',
  initialState,
  reducers: {
    togglePermissionStatus: (state, action: PayloadAction<string>) => {
      const permission = state.permissions.find(p => p.id === action.payload)
      if (permission) {
        permission.status = permission.status === 'active' ? 'inactive' : 'active'
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPermissions.pending, (state) => { state.loading = true; state.error = null })
      .addCase(fetchPermissions.fulfilled, (state, action) => {
        state.loading = false
        state.permissions = action.payload
      })
      .addCase(fetchPermissions.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message || '获取权限列表失败'
      })
      .addCase(addPermission.pending, (state) => { state.loading = true; state.error = null })
      .addCase(addPermission.fulfilled, (state, action) => {
        state.loading = false
        state.permissions.push(action.payload)
        state.permissions.sort((a, b) => a.sort - b.sort)
      })
      .addCase(addPermission.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message || '添加失败'
      })
      .addCase(updatePermission.pending, (state) => { state.loading = true; state.error = null })
      .addCase(updatePermission.fulfilled, (state, action) => {
        state.loading = false
        const index = state.permissions.findIndex(p => p.id === action.payload.id)
        if (index !== -1) {
          state.permissions[index] = { ...state.permissions[index], ...action.payload }
        }
      })
      .addCase(updatePermission.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message || '更新失败'
      })
      .addCase(deletePermission.pending, (state) => { state.loading = true; state.error = null })
      .addCase(deletePermission.fulfilled, (state, action) => {
        state.loading = false
        state.permissions = state.permissions.filter(p => p.id !== action.payload)
      })
      .addCase(deletePermission.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message || '删除失败'
      })
  },
})

export const { togglePermissionStatus } = permissionSlice.actions
export default permissionSlice.reducer
