import { resquestInstance } from './request'

export interface FormData {
    username: string
    password: string
}

export interface LoginResponse {
    code: number
    msg: string
    data?: {
        token: string
    }
}

export function getLoginAPI(formData: FormData): Promise<LoginResponse> {
    return resquestInstance({
        url: '/api/login',
        method: 'POST',
        data: formData
    })
}