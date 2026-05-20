import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import type { User } from '@/types'
import { getUsersAPI, addUserAPI, updateUserAPI, deleteUserAPI } from '@/API/aois'

interface UserState {
    permissions: User[]
    loading: boolean
    error: string | null
}

const initialState: UserState = {
    permissions: [
        { id: '1', name: '张三', email: 'zhangsan@example.com', phone: '13800138000', role: '管理员', status: 'active', createTime: '2024-01-01 10:00:00' },
        { id: '2', name: '李四', email: 'lisi@example.com', phone: '13800138001', role: '普通用户', status: 'inactive', createTime: '2024-01-02 11:00:00' },
        { id: '3', name: '王五', email: 'wangwu@example.com', phone: '13800138002', role: 'VIP用户', status: 'active', createTime: '2024-01-03 12:00:00' },
        { id: '4', name: '赵六', email: 'zhaoliu@example.com', phone: '13800138003', role: '普通用户', status: 'active', createTime: '2024-01-04 13:00:00' },
    ],
    loading: false,
    error: null,
}

export const fetchUsers = createAsyncThunk(
    'user/fetch',
    async () => {
        const res = await getUsersAPI()
        return res.data
    }
)

export const addUser = createAsyncThunk(
    'user/add',
    async (user: Omit<User, 'id'>) => {
        const res = await addUserAPI(user)
        return res.data
    }
)

export const updateusers = createAsyncThunk(
    'user/update',
    async ({ id, update }: { id: string; update: Partial<User> }) => {
        const res = await updateUserAPI(id, update)
        return res.data
    }
)

export const deleteUser = createAsyncThunk(
    'user/delete',
    async (id: string) => {
        await deleteUserAPI(id)
        return id
    }
)

const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        clearUsers: (state) => {
            state.permissions = []
        },
        toggleUserStatus: (state, action: PayloadAction<string>) => {
            const user = state.permissions.find(p => p.id === action.payload)
            if (user) {
                user.status = user.status === 'active' ? 'inactive' : 'active'
            }
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchUsers.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(fetchUsers.fulfilled, (state, action) => {
                state.loading = false
                state.permissions = action.payload
            })
            .addCase(fetchUsers.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message || '获取用户列表失败'
            })
            .addCase(addUser.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(addUser.fulfilled, (state, action) => {
                state.loading = false
                state.permissions.push(action.payload)
            })
            .addCase(addUser.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message || '添加失败'
            })
            .addCase(deleteUser.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(deleteUser.fulfilled, (state, action) => {
                state.loading = false
                state.permissions = state.permissions.filter(p => p.id !== action.payload)
            })
            .addCase(deleteUser.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message || '删除失败'
            })
            .addCase(updateusers.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(updateusers.fulfilled, (state, action) => {
                state.loading = false
                const index = state.permissions.findIndex(p => p.id === action.payload.id)
                if (index !== -1) {
                    state.permissions[index] = action.payload
                }
            })
            .addCase(updateusers.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message || '更新失败'
            })
    },
})

export const { clearUsers, toggleUserStatus } = userSlice.actions
export default userSlice.reducer
