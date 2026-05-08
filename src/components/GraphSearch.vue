<template>
  <div class="search-box">
    <input
      ref="searchInputEl"
      v-model="filterQuery"
      class="search-input"
      type="text"
      :placeholder="t('search.placeholder')"
    />
    <span v-if="debouncedQuery" class="search-match-count">{{ matchCount }}</span>
    <button v-if="filterQuery" class="search-clear" @click="clear">&#x2715;</button>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { useI18n } from 'vue-i18n'

interface Node {
  title: string
}

const { t } = useI18n()

const props = defineProps<{
  nodes: Node[]
}>()

const emit = defineEmits<{
  search: [query: string]
}>()

const filterQuery    = ref('')
const debouncedQuery = ref('')
const searchInputEl  = ref<HTMLInputElement | null>(null)

let debounceTimer = 0

watch(filterQuery, (value) => {
  clearTimeout(debounceTimer)
  if (!value) {
    debouncedQuery.value = ''
  } else {
    debounceTimer = window.setTimeout(() => { debouncedQuery.value = value }, 300)
  }
})

watch(debouncedQuery, (value) => emit('search', value))

const matchCount = computed<number>(() => {
  if (!debouncedQuery.value) return 0
  const q = debouncedQuery.value.toLowerCase()
  return props.nodes.filter(n => n.title.toLowerCase().includes(q)).length
})

function clear(): void {
  filterQuery.value = ''
}

function onKeydown(e: KeyboardEvent): void {
  if (e.key === '/' && document.activeElement !== searchInputEl.value) {
    e.preventDefault()
    searchInputEl.value?.focus()
  }
  if (e.key === 'Escape' && filterQuery.value) {
    clear()
    searchInputEl.value?.blur()
  }
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onUnmounted(() => window.removeEventListener('keydown', onKeydown))
</script>

<style scoped>
.search-box {
  display: flex;
  align-items: center;
  gap: 4px;
}
.search-input {
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid #445;
  border-radius: 4px;
  color: inherit;
  font-size: 0.8rem;
  padding: 3px 8px;
  width: 160px;
  outline: none;
}
.search-input:focus {
  border-color: #88aaff;
}
.search-match-count {
  font-size: 0.75rem;
  opacity: 0.7;
  min-width: 1.5em;
  text-align: right;
}
.search-clear {
  background: none;
  border: none;
  color: inherit;
  cursor: pointer;
  font-size: 0.8rem;
  opacity: 0.6;
  padding: 0 2px;
}
.search-clear:hover {
  opacity: 1;
}
</style>
