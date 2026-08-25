import { resquestInstance } from './request'
import type { User, MenuPermissionItem } from '@/types'

// ======================== 登录 ========================
export interface FormData {
    username: string
    password: string
}

export interface LoginResponse {
    code: number
    msg: string
    data?: {
        token: string
        role: string
    }
}

export function getLoginAPI(formData: FormData): Promise<LoginResponse> {
    return resquestInstance({
        url: '/login',
        method: 'POST',
        data: formData
    })
}

// ======================== 用户管理 ========================
export function getUsersAPI(): Promise<{ code: number; data: User[] }> {
    return resquestInstance.get('/users')
}

export function addUserAPI(user: Omit<User, 'id'>): Promise<{ code: number; data: User }> {
    return resquestInstance.post('/users', user)
}

export function updateUserAPI(id: string, update: Partial<User>): Promise<{ code: number; data: User }> {
    return resquestInstance.put(`/users/${id}`, update)
}

export function deleteUserAPI(id: string): Promise<{ code: number; msg: string }> {
    return resquestInstance.delete(`/users/${id}`)
}

// ======================== 权限管理 ========================
export function getPermissionsAPI(): Promise<{ code: number; data: MenuPermissionItem[] }> {
    return resquestInstance.get('/permissions')
}

export function addPermissionAPI(permission: Omit<MenuPermissionItem, 'id'>): Promise<{ code: number; data: MenuPermissionItem }> {
    return resquestInstance.post('/permissions', permission)
}

export function updatePermissionAPI(id: string, updates: Partial<MenuPermissionItem>): Promise<{ code: number; data: MenuPermissionItem }> {
    return resquestInstance.put(`/permissions/${id}`, updates)
}

export function deletePermissionAPI(id: string): Promise<{ code: number; msg: string }> {
    return resquestInstance.delete(`/permissions/${id}`)
}