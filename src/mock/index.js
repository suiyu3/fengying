/**
 * Mock 请求路由器 —— 根据请求的 method + URL 返回对应的假数据
 * 拦截所有 Axios 请求，匹配后返回模拟数据（带延迟模拟网络请求）
 */
import {
  loginSuccess,
  loginFail,
  registerSuccess,
  wordCloudData,
  categoryData,
  getHotList,
  monitorHistoryData,
  getIdentifyResult,
  getMonitorList,
  getHistoryList,
  getCollectList,
  personalInfo,
  monitorCreateSuccess,
  collectSuccess,
  deleteSuccess,
} from './data'

/** 模拟网络延迟 (ms) */
const DELAY = 300

/** 延迟函数 */
const sleep = (ms = DELAY) => new Promise((resolve) => setTimeout(resolve, ms))

/**
 * 解析请求，返回匹配的 mock 响应
 * @param {object} config - axios 请求配置 { method, url, params, data }
 * @returns {Promise<object>} mock 响应数据
 */
export async function mockRequest(config) {
  await sleep(DELAY)

  const { method, url, params, data } = config
  const reqData = data || {} // POST body
  const reqParams = params || {} // GET query params

  // 从 URL 中提取纯路径（兼容完整 URL 和纯路径两种格式）
  let path
  if (url.startsWith('http')) {
    path = new URL(url).pathname
  } else {
    path = url
  }
  // 规范化为无后缀斜杠的路径
  path = path.replace(/\/$/, '').replace(/\/{2,}/g, '/')

  // ==================== 登录 ====================
  if (method === 'get' && path === '/login') {
    // 模拟：account=admin, password=123456 才能登录成功
    if (reqParams.account === 'admin' && reqParams.password === '123456') {
      return loginSuccess
    }
    return loginFail
  }

  // ==================== 注册 ====================
  if (method === 'post' && path === '/register') {
    return registerSuccess
  }

  // ==================== 全国谣言词云图 ====================
  if (method === 'get' && path === '/nationwide/rumor/WCD') {
    return { data: wordCloudData }
  }

  // ==================== 全国谣言类别统计 ====================
  if (method === 'get' && path === '/nationwide/rumor/category') {
    return { data: categoryData }
  }

  // ==================== 全国谣言热榜 ====================
  if (method === 'get' && path === '/nationwide/rumor/list') {
    return getHotList(Number(reqParams.page) || 1, Number(reqParams.limit) || 12)
  }

  // ==================== 全国谣言来源统计(地区) ====================
  if (method === 'get' && path === '/nationwide/crawler/category') {
    return { data: categoryData }
  }

  // ==================== 用户监测历史 ====================
  if (method === 'get' && path === '/user/history/monitoring') {
    return monitorHistoryData
  }

  // ==================== 手动识别（上传文本） ====================
  if (method === 'post' && path === '/rumor/upload_text') {
    return getIdentifyResult({
      title: reqData.title,
      text: reqData.text,
      img_path: reqData.img_path,
      comments: reqData.comments,
      form: reqData.form,
    })
  }

  // ==================== 自动识别（上传URL） ====================
  if (method === 'post' && path === '/rumor/upload_url') {
    return getIdentifyResult({
      title: 'URL链接识别结果',
      text: '通过URL链接抓取的新闻内容。该链接指向的页面包含了一篇关于近期热点事件的报道。系统已自动提取页面中的文本内容和图片信息进行分析。',
      form: reqData.type === 1 ? '腾讯新闻' : reqData.type === 2 ? '网易新闻' : '搜狐新闻',
      type: '综合',
    })
  }

  // ==================== 收藏 ====================
  if (method === 'post' && path === '/collection/insert') {
    return collectSuccess
  }

  // ==================== 取消收藏 ====================
  if (method === 'post' && path === '/collection/delete') {
    return collectSuccess
  }

  // ==================== 谣言事件库结果(监测页面) ====================
  if (method === 'get' && path === '/rumor/crawler_bad/result') {
    return getIdentifyResult({
      title: '监测抓取结果详情',
      text: '这是从监测任务中抓取到的谣言信息详情。系统通过关键词匹配和时间范围筛选，从各平台抓取了相关数据。经AI分析后给出了综合可信度判断。',
      form: pickFromArr(['新浪微博', '百度', '今日头条', '知乎', '腾讯新闻']),
    })
  }

  // ==================== 谣言识别结果(个人中心) ====================
  if (method === 'get' && path === '/rumor/outcome') {
    return getIdentifyResult({
      title: '历史识别记录详情',
      text: '这是您之前的谣言识别记录。您可以查看当时的分析结果和综合报告。如需重新分析，请返回识别页面重新提交。',
      form: pickFromArr(['新浪微博', '百度', '今日头条', '知乎', '腾讯新闻']),
    })
  }

  // ==================== 浏览图片 ====================
  if (method === 'get' && path.startsWith('/browse/')) {
    // 返回一个 1x1 透明 PNG 的 data URL 作为占位图片
    return { data: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=' }
  }

  // ==================== 创建监测任务 ====================
  if (method === 'post' && path === '/rumor/monitoring') {
    return monitorCreateSuccess
  }

  // ==================== 谣言事件库列表 ====================
  if (method === 'get' && path === '/rumor/crawler_bad') {
    return getMonitorList({
      limit: Number(reqParams.limit) || 10,
      page: Number(reqParams.page) || 1,
      type: reqParams.type,
      keyword: reqParams.keyword,
    })
  }

  // ==================== 删除监测(任务) ====================
  if (method === 'get' && path === '/rumor/monitoring/delete') {
    return deleteSuccess
  }

  // ==================== 删除监测(数据) ====================
  if (method === 'get' && path === '/rumor/monitoring/data_delete') {
    return deleteSuccess
  }

  // ==================== 识别历史记录 ====================
  if (method === 'get' && path === '/user/history/identify') {
    return getHistoryList()
  }

  // ==================== 收藏列表 ====================
  if (method === 'get' && path === '/user/collection') {
    return getCollectList()
  }

  // ==================== 删除历史记录 ====================
  if (method === 'get' && path === '/user/history/delete') {
    return deleteSuccess
  }

  // ==================== 个人信息 ====================
  if (method === 'get' && path === '/user/info') {
    return personalInfo
  }

  // ==================== 未知请求 ====================
  console.warn(`[Mock] 未匹配的请求: ${method.toUpperCase()} ${path}`, { params: reqParams, data: reqData })
  return { code: 404, msg: 'Mock: 接口未配置', data: null }
}

/** 从数组中随机取一个 */
function pickFromArr(arr) {
  return arr[Math.floor(Math.random() * arr.length)]
}
