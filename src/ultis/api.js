import axios from "axios";
import { clearToken, getAccessToken, getRefreshToken, setTokens } from "./token";

const api = axios.create({
    baseURL: import.meta.env.VITE_BACKEND_URL
})

api.interceptors.request.use((config) => {
    const token = getAccessToken()
    console.log(token)
    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }
    return config
})

let isRefreshing = false
let failedQueue = []

const processQueue = (error, token = null) => {
    failedQueue.forEach(prom => {
        if (error) {
            prom.reject(error)
        } else {
            prom.resolve(token)
        }
    })
    failedQueue = []
}

api.interceptors.response.use(response => response, async error => {
    const originalRequest = error.config
    if (error.response?.status === 401 && !originalRequest._retry) {
        if (isRefreshing) {
            return new Promise((resolve, reject) => {
                failedQueue.push({ resolve, reject })
            }).then(token => {
                originalRequest.headers.Authorization = `Bearer ${token}`
                return api(originalRequest)
            }).catch(err => Promise.reject(err))
        }

        originalRequest._retry = true
        isRefreshing = true

        try {
            // const refreshToken = getRefreshToken()

            const { data } = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/auth/refresh`,
                {},
                { withCredentials: true }
            )
            const newAccess = data.accessToken

            setTokens(newAccess, '')

            api.defaults.headers.Authorization = `Bearer ${newAccess}`
            processQueue(null, newAccess)
            return api(originalRequest)


        } catch (err) {
            console.log(err)
            processQueue(err, null)
            clearToken()
            window.location.href = '/'
            return Promise.reject(err)
        } finally {
            isRefreshing = false
        }
    }
    return Promise.reject(error)
})

export default api