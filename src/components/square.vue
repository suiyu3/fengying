<script lang="ts" setup>
import { ref, onMounted, nextTick, onUnmounted } from 'vue'
import * as echarts from 'echarts'
import type { ECharts } from 'echarts'
import 'echarts-wordcloud'

interface DataItem {
  name: string
  value: number
}

const listValue: DataItem[] = [
  { name: '微博', value: 38 },
  { name: '腾讯', value: 22 },
  { name: '小红书', value: 12 },
  { name: '知乎', value: 28 },
  { name: '网易', value: 35 },
  { name: '百度', value: 18 },
  { name: '今日头条', value: 32 },
  { name: '搜狐', value: 10 },
]

const chartRef = ref<HTMLElement | null>(null)
let myChart: ECharts | null = null

const handleResize = () => {
  if (myChart) {
    myChart.resize()
  }
}

const colors = [
  'rgba(56, 135, 224, 1)',
  'rgba(88, 142, 204, 1)',
  'rgba(123, 171, 227, 1)',
  'rgba(56, 222, 224, 1)',
  'rgba(56, 224, 182, 1)',
  'rgba(67, 207, 124, 1)',
  'rgba(51, 236, 198, 1)',
  'rgba(78, 198, 140, 1)',
]

const getOption = (data: DataItem[]) => {
  return {
    color: colors,
    tooltip: {
      trigger: 'item' as const,
      formatter: function (params: { name: string; value: number }) {
        return `<div
              style="
                width: 228px;
                height: 89px;
                opacity: 1;
                border-radius: 8px;
                background: rgba(60, 66, 84, 0.5);
                border: 1px solid rgba(60, 66, 84, 1);
                padding: 10px 10px 10px 10px;
              "
            >
              <div style="min-width: 208px; height: 17px; font-size: 14px; font-weight: 500; color: rgba(255, 255, 255, 1)">
               ${params.name}
              </div>
              <div style="width: 100%; height: 44px; font-size: 16px; color: rgba(255, 255, 255, 1);display: flex;align-items:center;
                  justify-content: center;">
               ${params.value}
              </div>
            </div>`
      },
      backgroundColor: 'rgba(0, 0, 0, 0)',
      borderColor: 'rgba(0, 0, 0, 0)',
      borderWidth: 0,
      padding: 0,
    },
    legend: {
      data: data.map((item) => item.name),
      icon: 'rect' as const,
      top: 10,
      right: '6%',
      itemGap: 20,
      itemWidth: 12,
      itemHeight: 8,
    },
    grid: {
      left: '6%',
      right: '3%',
      top: '16%',
      bottom: 35,
    },
    xAxis: {
      type: 'category' as const,
      data: data.map((item) => item.name),
      axisTick: { alignWithLabel: true },
      axisLine: { show: false },
      axisLabel: {
        color: 'rgba(255, 255, 255, 1)',
        fontSize: 12,
        interval: 0,
        margin: 20,
        align: 'center' as const,
      },
    },
    yAxis: {
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: { color: 'rgba(255, 255, 255, 1)', fontSize: 14, margin: 2 },
      splitLine: { show: false, lineStyle: { type: 'dashed' as const } },
    },
    series: [
      {
        name: '谣言数据',
        type: 'bar' as const,
        barWidth: '30%',
        // ECharts 5: itemStyle 直接写属性，不再需要 normal 包裹
        itemStyle: {
          color: function (params: { dataIndex: number }) {
            return colors[params.dataIndex % colors.length]
          },
          shadowColor: 'rgba(0, 0, 0, 0)',
          shadowBlur: 0,
          borderRadius: 5,
          borderWidth: 0,
        },
        // ECharts 5: emphasis 提升为 series 的顶级属性
        emphasis: {
          itemStyle: {
            shadowColor: 'rgba(85, 169, 224, 1)',
            shadowBlur: 20,
          },
        },
        label: {
          show: false,
          position: 'top' as const,
        },
        data: data.map((item) => item.value),
      },
    ],
  }
}

const initChart = () => {
  if (!chartRef.value) return

  myChart = echarts.init(chartRef.value)
  updateChart()

  window.addEventListener('resize', handleResize)
}

const updateChart = () => {
  if (!myChart || !listValue) return

  const option = getOption(listValue)
  myChart.setOption(option, true)
}

onMounted(() => {
  nextTick(() => {
    initChart()
  })
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
  if (myChart) {
    myChart.dispose()
  }
})
</script>

<template>
  <div ref="chartRef" class="regional-chart"></div>
</template>

<style>
.regional-chart {
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  align-items: center;
  margin-left: 35px;
  margin-top: 39px;
  height: 69%;
  width: 86%;
}
</style>
