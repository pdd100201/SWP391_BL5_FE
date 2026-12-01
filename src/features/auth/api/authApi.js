import { apiClient } from '../../../shared/services/apiClient.js'

export const authApi = {
  async login(email, password) {
    const { data } = await apiClient.post('/auth/login', { email, password })
    return data
  },

  async logout(refreshToken) {
    const { data } = await apiClient.post('/auth/logout', { refreshToken })
    return data
  },
}
