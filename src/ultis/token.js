export const getAccessToken = () => localStorage.getItem('accessToken')
export const getRefreshToken = () => localStorage.getItem('refreshToken')

export const setTokens = (acesss, refresh) => {
    localStorage.setItem('accessToken', acesss)
    localStorage.setItem('refreshToken', refresh)
}

export const clearToken = () => {
    localStorage.removeItem('accessToken')
    localStorage.removeItem('refreshToken')
}