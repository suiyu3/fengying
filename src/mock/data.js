/**
 * 假数据模块 —— 替代后端接口的所有数据
 * 当后端服务器不可用时，前端项目仍然可以正常运行和演示
 */

// ==================== 工具函数 ====================

/** 生成指定范围的随机整数 */
const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min

/** 生成当前时间戳（毫秒） */
const now = () => Date.now()

/** 几天前的时间戳 */
const daysAgo = (n) => now() - n * 86400000

/** 随机选择数组元素 */
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)]

// ==================== 登录/注册 ====================

/** 模拟登录成功响应 */
export const loginSuccess = {
  code: 200,
  msg: '登录成功',
  data: {
    token: 'mock-jwt-token-fengying-2025-xxxxx',
    user: {
      name: '风影捕手用户',
      account: 'admin',
      email: 'admin@fengying.com',
    },
  },
}

/** 模拟登录失败响应 */
export const loginFail = {
  code: 500,
  msg: '账号或密码错误，请重试',
}

/** 模拟注册成功响应 */
export const registerSuccess = {
  code: 200,
  msg: '注册成功',
}

// ==================== 数据大屏 —— 词云图 ====================

export const wordCloudData = [
  { name: '谣言', value: 980 },
  { name: '辟谣', value: 850 },
  { name: '疫情', value: 780 },
  { name: '食品安全', value: 720 },
  { name: '辐射', value: 680 },
  { name: '日本核废水', value: 650 },
  { name: '地震', value: 620 },
  { name: '疫苗', value: 590 },
  { name: '转基因', value: 560 },
  { name: '5G', value: 530 },
  { name: '地震云', value: 500 },
  { name: '洪灾', value: 480 },
  { name: '医保', value: 450 },
  { name: '房价', value: 420 },
  { name: '核污染', value: 390 },
  { name: '新冠', value: 360 },
  { name: '食品安全法', value: 330 },
  { name: '台风', value: 300 },
  { name: '空气污染', value: 270 },
  { name: '水污染', value: 250 },
  { name: '教育改革', value: 230 },
  { name: '人口', value: 210 },
  { name: '经济危机', value: 190 },
  { name: '股市', value: 170 },
  { name: '人工智能', value: 150 },
  { name: '新能源', value: 130 },
  { name: '电动车', value: 110 },
  { name: '芯片', value: 90 },
  { name: '中美贸易', value: 70 },
  { name: '华为', value: 50 },
]

// ==================== 数据大屏 —— 类别统计 ====================

export const categoryData = [
  { category: '政治', num: 4280 },
  { category: '经济', num: 3650 },
  { category: '社会', num: 8920 },
  { category: '体育', num: 1560 },
  { category: '娱乐', num: 4520 },
  { category: '科技', num: 2890 },
  { category: '军事', num: 1340 },
  { category: '环保', num: 2180 },
  { category: '文化', num: 1760 },
  { category: '灾难', num: 3240 },
  { category: '健康', num: 5120 },
  { category: '其他', num: 980 },
]

// ==================== 数据大屏 —— 全国热榜 ====================

const hotTopics = [
  '日本核废水排海引发国际社会广泛关注',
  '某地发生6.5级地震震源深度10千米系谣言',
  '专家辟谣：转基因食品对人体有害说法不实',
  '网传某品牌食品含致癌物质官方回应来了',
  '5G基站辐射远超4G这是真的吗',
  '新冠新变种正在全球传播死亡率飙升',
  '某地楼市即将崩盘引发大量群众恐慌',
  '社保卡将全面停用旧的卡不能再使用',
  '今年将出现史上最强厄尔尼诺现象',
  '食用碘盐可以防辐射不要再被误导了',
  '高考改革方案将取消英语主科地位',
  '人工智能将导致数亿人失业官方辟谣',
  '电动车电池爆炸事故频发厂家回应',
  '中美贸易谈判破裂全球经济面临危机',
  '某地发现大型油田储量高达数十亿吨',
  '华为研发出国产光刻机打破西方垄断',
  '台风命名规则改变今年台风数量将翻倍',
  '教育改革新政策幼儿园将纳入义务教育',
  '空气污染导致肺癌发病率激增专家解读',
  '高速公路将全面取消收费交通部回应',
  '房价即将大跌多地已开始暗中降价',
  '外星人信号被中国天眼接收到官方回应',
  '新冠疫苗后遗症严重多人出现不良反应',
  '某地发生重大食品安全事件多人中毒',
  '核电站泄漏辐射值超标当地居民紧急疏散',
  '全球气候变暖将导致海平面上升淹没沿海',
  '数字货币将全面取代纸币现金即将作废',
  '考研政策重大调整部分专业将不再招收',
  '养老金入市将导致退休金大幅缩水',
  '新能源汽车补贴将全面取消引发抢购潮',
]

/** 根据 page 生成不同的热榜数据（每页12条） */
export function getHotList(page = 1, limit = 12) {
  const start = ((page - 1) * limit) % hotTopics.length
  const items = []
  for (let i = 0; i < limit; i++) {
    const idx = (start + i) % hotTopics.length
    items.push({
      text: hotTopics[idx],
      hot: rand(8000, 99999),
      category: pick(['政治', '经济', '社会', '科技', '娱乐', '健康', '军事', '环保']),
      form: pick(['新浪微博', '百度', '今日头条', '知乎', '腾讯新闻', '网易新闻']),
      time: daysAgo(rand(0, 7)),
    })
  }
  return { data: items }
}

// ==================== 数据大屏 —— 监测历史 ====================

export const monitorHistoryData = {
  data: {
    monitoring_lists: [
      { id: 1, uid: 'm1', keyword: '地震', title: '云南6.5级地震监测', time: daysAgo(1), end_time: daysAgo(0) },
      { id: 2, uid: 'm2', keyword: '食品安全', title: '转基因食品相关谣言监测', time: daysAgo(3), end_time: daysAgo(0) },
      { id: 3, uid: 'm3', keyword: '疫苗', title: '新冠疫苗相关舆论监测', time: daysAgo(5), end_time: daysAgo(0) },
      { id: 4, uid: 'm4', keyword: '核废水', title: '日本核废水排海舆情监测', time: daysAgo(7), end_time: daysAgo(0) },
    ],
    monitoring_data: [
      { id: 101, result_id: 'r1', keyword: '地震', title: '网传云南将发生8级大地震', text: '近日网传...', category: '灾难', form: '新浪微博', time: daysAgo(2) },
      { id: 102, result_id: 'r2', keyword: '食品安全', title: '某品牌方便面含塑料颗粒', text: '网络流传...', category: '健康', form: '抖音', time: daysAgo(4) },
    ],
  },
}

// ==================== 谣言识别 —— 识别结果 ====================

export function getIdentifyResult(input = {}) {
  const reliability = rand(15, 95) / 100
  const textFactor = rand(20, 90) / 100
  const imageFactor = input.img_path ? rand(30, 95) / 100 : null
  const id = rand(1000, 9999)
  const timestamp = now()

  const isFake = reliability < 0.5

  return {
    code: 200,
    msg: '分析完成',
    data: {
      id,
      title: input.title || '未命名新闻',
      text: input.text || '这是一条需要识别的新闻文本内容。近日网络上流传一则消息引发广泛关注。经过多维度分析，我们对此信息进行了综合评估。该信息涉及多个方面的内容，需要结合文本特征和图像特征进行判断。通过大数据比对和AI分析，我们给出了综合可信度评分。',
      reliability,
      text_factor: textFactor,
      image_factor: imageFactor !== null ? String(imageFactor) : 'null',
      emotion_factor: `EmotionFactor(predicted_emotion=${isFake ? 'fear' : 'neutral'}, probabilities={happiness=${(rand(5, 20) / 100).toFixed(2)}, sadness=${(rand(5, 25) / 100).toFixed(2)}, anger=${(rand(5, 30) / 100).toFixed(2)}, fear=${isFake ? (rand(30, 60) / 100).toFixed(2) : (rand(5, 15) / 100).toFixed(2)}, surprise=${(rand(5, 20) / 100).toFixed(2)}, disgust=${isFake ? (rand(15, 40) / 100).toFixed(2) : (rand(5, 15) / 100).toFixed(2)}, like=${isFake ? (rand(5, 15) / 100).toFixed(2) : (rand(40, 70) / 100).toFixed(2)}})`,
      word_cloud_diagrams: `[Wcd(name=谣言, value=${rand(80, 100)}), Wcd(name=虚假, value=${rand(70, 90)}), Wcd(name=${isFake ? '恐慌' : '真实'}, value=${rand(60, 85)}), Wcd(name=传播, value=${rand(50, 80)}), Wcd(name=网络, value=${rand(45, 75)}), Wcd(name=信息, value=${rand(40, 70)}), Wcd(name=分析, value=${rand(35, 65)}), Wcd(name=数据, value=${rand(30, 60)}), Wcd(name=监测, value=${rand(25, 55)}), Wcd(name=识别, value=${rand(20, 50)}), Wcd(name=舆论, value=${rand(15, 45)}), Wcd(name=辟谣, value=${rand(10, 40)}), Wcd(name=来源, value=${rand(10, 35)}), Wcd(name=官方, value=${rand(8, 30)}), Wcd(name=调查, value=${rand(5, 25)}), Wcd(name=真相, value=${rand(5, 20)}), Wcd(name=安全, value=${rand(3, 18)}), Wcd(name=关注, value=${rand(3, 15)}), Wcd(name=视频, value=${rand(2, 12)}), Wcd(name=图片, value=${rand(1, 10)})]`,
      report: isFake
        ? `经综合分析，该信息可信度较低（${Math.round(reliability * 100)}%），存在以下疑点：1）信息来源不明确，缺乏可靠出处；2）内容存在多处逻辑矛盾；3）相关图片经查证存在篡改痕迹；4）该信息与多个已知谣言模式高度匹配。建议用户关注官方渠道发布的权威信息，不轻信、不传播未经证实的内容。如发现谣言，请及时向平台举报。`
        : `经综合分析，该信息整体可信度较高（${Math.round(reliability * 100)}%），内容基本属实。信息来源较为可靠，文本逻辑清晰，未发现明显的虚假信息特征。但请注意，任何信息都可能存在偏差，建议结合多方信息综合判断。本检测结果仅供参考，具体以官方发布为准。`,
      form: input.form || '未知来源',
      type: input.type || pick(['社会', '科技', '健康', '政治', '经济']),
      time: timestamp,
    },
  }
}

// ==================== 监测列表 ====================

const monitorItems = [
  { id: 1001, reliability: 0.12, keyword: '地震', title: '网传云南大理将发生8级大地震', text: '', category: '灾难', form: '新浪微博', time: daysAgo(0) },
  { id: 1002, reliability: 0.23, keyword: '核废水', title: '日本核废水排海导致海产品严重污染', text: '', category: '环保', form: '今日头条', time: daysAgo(1) },
  { id: 1003, reliability: 0.85, keyword: '食品安全', title: '官方通报：某品牌奶粉检测合格', text: '', category: '健康', form: '腾讯新闻', time: daysAgo(1) },
  { id: 1004, reliability: 0.15, keyword: '疫苗', title: '接种新冠疫苗后出现严重不良反应', text: '', category: '健康', form: '知乎', time: daysAgo(2) },
  { id: 1005, reliability: 0.34, keyword: '教育改革', title: '教育部辟谣：高考英语分值不变', text: '', category: '教育', form: '百度', time: daysAgo(2) },
  { id: 1006, reliability: 0.91, keyword: '科技', title: '华为发布最新芯片产品官方信息确认', text: '', category: '科技', form: '腾讯新闻', time: daysAgo(3) },
  { id: 1007, reliability: 0.08, keyword: '辐射', title: '5G基站导致附近居民头晕失眠', text: '', category: '科技', form: '抖音', time: daysAgo(3) },
  { id: 1008, reliability: 0.42, keyword: '台风', title: '超强台风即将登陆沿海城市紧急预警', text: '', category: '灾难', form: '新浪微博', time: daysAgo(4) },
  { id: 1009, reliability: 0.76, keyword: '经济', title: '分析：房价走势趋稳不存在崩盘可能', text: '', category: '经济', form: '网易新闻', time: daysAgo(4) },
  { id: 1010, reliability: 0.19, keyword: '转基因', title: '转基因食品导致不孕不育？专家辟谣', text: '', category: '健康', form: '今日头条', time: daysAgo(5) },
  { id: 1011, reliability: 0.88, keyword: '航天', title: '中国空间站宇航员顺利完成任务返回', text: '', category: '科技', form: '腾讯新闻', time: daysAgo(5) },
  { id: 1012, reliability: 0.28, keyword: '医保', title: '退休人员医保卡将作废需重新办理', text: '', category: '社会', form: '小红书', time: daysAgo(6) },
  { id: 1013, reliability: 0.67, keyword: '环保', title: '某地水质检测合格达标官方发布数据', text: '', category: '环保', form: '百度', time: daysAgo(6) },
  { id: 1014, reliability: 0.11, keyword: '军事', title: '中国军队在边境集结引发地区紧张', text: '', category: '军事', form: '知乎', time: daysAgo(7) },
  { id: 1015, reliability: 0.72, keyword: '体育', title: '某运动员打破世界纪录国际田联确认', text: '', category: '体育', form: '新浪微博', time: daysAgo(7) },
  { id: 1016, reliability: 0.31, keyword: '空气污染', title: '北京雾霾将导致肺癌率飙升300%', text: '', category: '环保', form: '小红书', time: daysAgo(8) },
  { id: 1017, reliability: 0.94, keyword: '政策', title: '国务院发布最新经济刺激政策措施', text: '', category: '政治', time: daysAgo(8) },
  { id: 1018, reliability: 0.22, keyword: '食品安全', title: '外卖平台使用地沟油被曝光后辟谣', text: '', category: '健康', form: '抖音', time: daysAgo(9) },
  { id: 1019, reliability: 0.55, keyword: '文化', title: '某历史遗迹发现重大考古新成果', text: '', category: '文化', form: '腾讯新闻', time: daysAgo(9) },
  { id: 1020, reliability: 0.16, keyword: '人口', title: '中国人口将出现断崖式下降引发恐慌', text: '', category: '社会', form: '网易新闻', time: daysAgo(10) },
]

export function getMonitorList({ limit = 10, page = 1, type, keyword } = {}) {
  let filtered = [...monitorItems]

  // 按类别筛选 (type 是逗号分隔的字符串)
  if (type && type.trim()) {
    const types = type.split(',').filter(Boolean)
    if (types.length > 0 && types.length < 12) {
      filtered = filtered.filter((item) => types.includes(item.category))
    }
  }

  // 按关键词搜索
  if (keyword && keyword.trim()) {
    const kw = keyword.trim().toLowerCase()
    filtered = filtered.filter(
      (item) =>
        item.keyword?.toLowerCase().includes(kw) ||
        item.title?.toLowerCase().includes(kw) ||
        (item.text && item.text.toLowerCase().includes(kw)),
    )
  }

  const start = (page - 1) * limit
  const paged = filtered.slice(start, start + limit)

  return { data: paged }
}

// ==================== 个人中心 —— 识别历史 ====================

const historyItems = [
  { id: 2001, reliability: 0.85, keyword: '核废水', title: '日本核废水排海相关报道分析', type: '环保', form: '腾讯新闻', time: daysAgo(0) },
  { id: 2002, reliability: 0.12, keyword: '地震', title: '云南地震预测信息真实性分析', type: '灾难', form: '新浪微博', time: daysAgo(1) },
  { id: 2003, reliability: 0.67, keyword: '疫苗', title: '新冠疫苗安全性讨论帖分析', type: '健康', form: '知乎', time: daysAgo(2) },
  { id: 2004, reliability: 0.34, keyword: '食品安全', title: '转基因食品科普文章识别', type: '健康', form: '百度', time: daysAgo(3) },
  { id: 2005, reliability: 0.91, keyword: '科技', title: '5G技术对人体影响报道核实', type: '科技', form: '今日头条', time: daysAgo(4) },
  { id: 2006, reliability: 0.23, keyword: '教育', title: '高考改革方案真实性核查', type: '教育', form: '网易新闻', time: daysAgo(5) },
  { id: 2007, reliability: 0.56, keyword: '经济', title: '楼市政策调整传闻分析', type: '经济', form: '搜狐新闻', time: daysAgo(6) },
  { id: 2008, reliability: 0.78, keyword: '环保', title: '碳排放政策调整信息核实', type: '环保', form: '腾讯新闻', time: daysAgo(7) },
]

export function getHistoryList() {
  return { data: historyItems }
}

// ==================== 个人中心 —— 收藏列表 ====================

const collectItems = [
  { id: 3001, reliability: 0.85, keyword: '核废水', title: '日本核废水排海事件追踪', type: '环保', form: '腾讯新闻', time: daysAgo(1) },
  { id: 3002, reliability: 0.91, keyword: '航天', title: '中国空间站建设最新进展', type: '科技', form: '腾讯新闻', time: daysAgo(3) },
  { id: 3003, reliability: 0.88, keyword: '体育', title: '奥运冠军背后的故事', type: '体育', form: '新浪微博', time: daysAgo(5) },
  { id: 3004, reliability: 0.94, keyword: '政策', title: '国务院发布经济刺激政策', type: '政治', form: '百度', time: daysAgo(8) },
]

export function getCollectList() {
  return { data: collectItems }
}

// ==================== 个人中心 —— 个人信息 ====================

export const personalInfo = {
  data: {
    account: 'fengying_user',
    time: '2024年6月2日',
    email: 'fengying@example.com',
    collection: collectItems.length,
    rumor_monitoring: historyItems.length,
    rumor_results: monitorItems.length,
  },
}

// ==================== 监测 —— 创建监测 ====================

export const monitorCreateSuccess = {
  code: 200,
  msg: '监测任务创建成功，系统将在后台持续抓取相关数据',
}

// ==================== 收藏/取消收藏 ====================

export const collectSuccess = { code: 200, msg: '操作成功' }

// ==================== 删除 ====================

export const deleteSuccess = { code: 200, msg: '删除成功' }

// ==================== 图片浏览 ====================

export const imageData = 'mock-image-data'
