import axios from 'axios'

const resquestInstance = axios.create({
    baseURL: '/api',
    timeout: 5000
})

resquestInstance.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token')
        if (token) {
            config.headers.Authorization = `Bearer ${token}`
        }
        return config
    },
    (error) => {
        return Promise.reject(error)
    }
)

resquestInstance.interceptors.response.use(
    (res) => {
        return res.data
    },
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem('token')
            localStorage.removeItem('username')
            window.location.href = '/login'
        }
        return Promise.reject(error)
    }
)

export { resquestInstance }