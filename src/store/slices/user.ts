import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import type { User } from '@/types'

interface UserState {
    permissions: User[]
    loading: boolean
    error: string | null
}

const initialState: UserState = {
    permissions:[
        {
            id:'1',
            name:'张三',
            email:'zhangsan@example.com',
            phone:'13800138000',
            role:'管理员',
            status:'active',
            createTime:'2024-01-01 10:00:00'
        },
        {
            id:'2',
            name:'李四',
            email:'lisi@example.com',
            phone:'13800138001',
            role:'普通用户',
            status:'inactive',
            createTime:'2024-01-02 11:00:00'
        },
        {
            id:'3',
            name:'王五',
            email:'wangwu@example.com',
            phone:'13800138002',
            role:'VIP用户',
            status:'active',
            createTime:'2024-01-03 12:00:00'
        },
        {
            id:'4',
            name:'赵六',
            email:'zhaoliu@example.com',
            phone:'13800138003',
            role:'普通用户',
            status:'active',
            createTime:'2024-01-04 13:00:00'
        }
    ],
    loading:false,
    error:null
}

export const addUser = createAsyncThunk(
    'user/add',
    async(user: Omit<User, 'id'>) => {
        return new Promise<User>((resolve)=>{
            setTimeout(()=>{
                const newUser: User = {
                    ...user,
                    id:Date.now().toString()
                }
                resolve(newUser)
            },300)
        })
    }
)

export const updateusers = createAsyncThunk(
    'user/update',
    async({id,update}:{id:string,update:Partial<User>},{getState})=>{
        return new Promise<User>((resolve,reject)=>{
            setTimeout(()=>{
                try {
                    const state = getState() as {user:UserState}
                    const index = state.user.permissions.findIndex(p=>p.id===id)
                    let updatedUser:User | undefined
                    if(index!==-1){
                        updatedUser = {
                            ...state.user.permissions[index],
                            ...update
                        }
                    }
                    resolve(updatedUser!)
                } catch (error) {
                    reject(error)
                }
            },300)
        })
    }
)

export const deleteUser = createAsyncThunk(
    'user/delete',
    async(id:string)=>{
        return new Promise<string>((resolve)=>{
            setTimeout(()=>{
                resolve(id)
            },300)
        })
    }
)

export const searchUser = createAsyncThunk(
    'user/search',
    async(keyword:string,{getState})=>{
        return new Promise<User[]>((resolve)=>{
            setTimeout(()=>{
                const state = getState() as {user:UserState}
                const filtered = state.user.permissions.filter(p=>
                    p.name.includes(keyword)||
                    p.email.includes(keyword)||
                    p.phone.includes(keyword)
                )
                resolve(filtered)
            },300)
        })
    }
)

const UserSlice = createSlice({
    name:'user',
    initialState,
    reducers:{
        clearUsers:(state)=>{
            state.permissions = []
        },
        toggleUserStatus:(state,action:PayloadAction<string>)=>{
            const user = state.permissions.find(p=>p.id===action.payload)
            if(user){
                user.status = user.status === 'active' ? 'inactive' : 'active'
            }
        }
    },
    extraReducers:(builder)=>{
        builder
            .addCase(addUser.pending,(state)=>{
                state.loading = true
                state.error = null
            })
            .addCase(addUser.fulfilled,(state,action)=>{
                state.loading = false
                state.permissions.push(action.payload)
            })
            .addCase(addUser.rejected,(state,action)=>{
                state.loading = false
                state.error = action.error.message || '添加失败'
            })
            .addCase(deleteUser.pending,(state)=>{
                state.loading = true
                state.error = null
            })
            .addCase(deleteUser.fulfilled,(state,action)=>{
                state.loading = false
                state.permissions = state.permissions.filter(p=>p.id!==action.payload)
            })
            .addCase(deleteUser.rejected,(state,action)=>{
                state.loading = false
                state.error = action.error.message || '删除失败'
            })
            .addCase(updateusers.pending,(state)=>{
                state.loading = true
                state.error = null
            })
            .addCase(updateusers.fulfilled,(state,action)=>{
                state.loading = false
                if(action.payload) {
                    const index = state.permissions.findIndex(p=>p.id===action.payload.id)
                    if(index!==-1){
                        state.permissions[index] = action.payload
                    }
                }
            })
            .addCase(updateusers.rejected,(state,action)=>{
                state.loading = false
                state.error = action.error.message || '更新失败'
            })
            .addCase(searchUser.pending,(state)=>{
                state.loading = true
                state.error = null
            })
            .addCase(searchUser.fulfilled,(state,action)=>{
                state.loading = false
                state.error = null
                state.permissions = action.payload
            })
            .addCase(searchUser.rejected,(state,action)=>{
                state.loading = false
                state.error = action.error.message || '搜索失败'
            })
    }
})
export const {clearUsers,toggleUserStatus} = UserSlice.actions
export default UserSlice.reducer