<!--
  [INPUT]: 依赖 vue 的响应式 API；数据由调用方传入
  [OUTPUT]: 组件，属性 items、label、filterKey
  [POS]: components 中摄影页与项目页 Blender 区共用的画廊。按 filterKey 字段分类筛选。原生 dialog 显示大图或视频；视频 preload=none。打开时锁定 body 滚动，关闭后焦点回到触发按钮。
  [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
-->
<template>
  <div>
    <div class="filter-group" :aria-label="`${label}分类`">
      <button
        v-for="item in categories"
        :key="item"
        :aria-pressed="category === item"
        @click="category = item"
      >
        {{ item }}
      </button>
    </div>
    <p class="results-count" role="status">{{ filtered.length }} 件作品</p>
    <ul class="work-grid">
      <li v-for="work in filtered" :key="work.id">
        <button class="work-open" :aria-label="`查看${work.title}`" @click="openWork(work)">
          <img
            :src="work.image"
            :alt="work.title"
            width="800"
            height="600"
            loading="lazy"
            decoding="async"
          />
          <span class="work-caption"
            ><strong>{{ work.title }}</strong
            ><span>{{ work[filterKey] }}{{ work.video ? ' · 视频' : '' }}</span></span
          >
        </button>
      </li>
    </ul>
    <dialog
      ref="dialog"
      class="work-dialog"
      aria-labelledby="work-title"
      @close="afterClose"
      @click="closeOnBackdrop"
    >
      <div v-if="selected" class="dialog-content">
        <button class="dialog-close" autofocus @click="closeWork">关闭</button>
        <video
          v-if="selected.video"
          :src="selected.video"
          :poster="selected.image"
          controls
          playsinline
          preload="none"
        ></video>
        <img v-else :src="selected.image" :alt="selected.title" />
        <div class="dialog-caption">
          <h2 id="work-title">{{ selected.title }}</h2>
          <p v-if="selected.fullDescription">{{ selected.fullDescription }}</p>
          <p v-else>{{ selected.category }}</p>
        </div>
      </div>
    </dialog>
  </div>
</template>
<script setup>
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'
const props = defineProps({
  items: { type: Array, required: true },
  label: { type: String, default: '作品' },
  filterKey: { type: String, default: 'category' },
})
const category = ref('全部')
const collection = computed(() => props.items)
const categories = computed(() => [
  '全部',
  ...new Set(collection.value.map(work => work[props.filterKey])),
])
const filtered = computed(() =>
  collection.value.filter(
    work => category.value === '全部' || work[props.filterKey] === category.value
  )
)
const dialog = ref(null)
const selected = ref(null)
let previousOverflow = null
let opener = null
const afterClose = () => {
  if (previousOverflow !== null) document.body.style.overflow = previousOverflow
  previousOverflow = null
  selected.value = null
  opener?.focus()
  opener = null
}
const closeWork = () => {
  dialog.value?.close()
  afterClose()
}
const openWork = async work => {
  opener = document.activeElement
  selected.value = work
  await nextTick()
  previousOverflow = document.body.style.overflow
  document.body.style.overflow = 'hidden'
  dialog.value.showModal()
}
const closeOnBackdrop = event => {
  if (event.target === dialog.value) closeWork()
}
watch(
  () => props.items,
  () => {
    category.value = '全部'
    closeWork()
  }
)
onBeforeUnmount(() => {
  dialog.value?.close()
  afterClose()
})
</script>
