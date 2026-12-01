import { apiClient } from '../../../shared/services/apiClient.js'

export const homeApi = {
  async listCourses({ search, category } = {}) {
    const { data } = await apiClient.get('/public/courses', { params: { search, category } })
    return data
  },

  async listPosts({ search, category, page = 0, size = 3 } = {}) {
    const { data } = await apiClient.get('/public/posts', { params: { search, category, page, size } })
    return data
  },
}
