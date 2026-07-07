import axios from 'axios'
import { ElMessage } from 'element-plus'
import { mockRequest } from '@/mock'

// ========== Mock 模式开关 ==========
// 设为 true 使用假数据，false 使用真实后端
const USE_MOCK = true

// 后端基地址（仅在 USE_MOCK = false 时使用）
const BASE_URL = 'https://fazhu.icu/api/'

/**
 * 自定义 Mock Adapter —— 替代 Axios 默认的 HTTP adapter
 * 所有请求都会被路由到 mockRequest()，不会发出真实网络请求
 */
const mockAdapter = (config) => {
  // 直接传递原始路径（如 /login），由 mock 路由自行解析
  const mockConfig = {
    method: config.method || 'get',
    url: config.url,
    params: config.params,
    data: config.data,
  }

  return mockRequest(mockConfig).then((mockData) => {
    // 返回符合 Axios 响应格式的对象
    return {
      data: mockData,
      status: 200,
      statusText: 'OK',
      headers: {},
      config,
    }
  })
}

// 创建 Axios 实例
const request = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  // 关键：使用 mock adapter 替代真实 HTTP adapter
  ...(USE_MOCK ? { adapter: mockAdapter } : {}),
})

// 请求拦截器（mock 模式下也会经过这里）
request.interceptors.request.use(
  (config) => {
    // 确保 URL 统一处理
    if (!config.url.startsWith('http') && !USE_MOCK) {
      config.url = `${BASE_URL}${config.url.startsWith('/') ? '' : '/'}${config.url}`
    }

    console.log('[Request]', config.method?.toUpperCase(), config.url, config.params || config.data || '')

    // 添加 Token
    const userData = JSON.parse(localStorage.getItem('authToken') || 'null')
    if (userData) {
      config.headers['Authorization'] = userData
    }

    return config
  },
  (error) => {
    console.error('Request error:', error)
    return Promise.reject(error)
  },
)

// 响应拦截器
request.interceptors.response.use(
  (response) => {
    // response.data 就是 mock 返回的数据（已经是业务数据格式）
    const bizData = response.data

    // 对登录接口做特殊处理：非 200 时显示错误消息
    if (bizData.code && bizData.code !== 200 && bizData.msg) {
      // 不在这里弹错误，让各页面自行处理（有些页面需要根据 code 做不同逻辑）
    }

    return bizData
  },
  (error) => {
    // mock 模式下一般不会走到这里
    let errorMsg = '网络异常，请稍后重试'
    if (error.response) {
      errorMsg = error.response.data?.message || `请求错误：${error.response.status}`
    } else if (error.request) {
      errorMsg = '服务器未响应，请检查网络'
    }
    console.error('API Error:', errorMsg)
    ElMessage.error(errorMsg)
    return Promise.reject(error)
  },
)

export default request
