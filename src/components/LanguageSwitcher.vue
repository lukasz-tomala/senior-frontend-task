<template>
  <div class="lang-switcher">
    <button :class="['lang-btn', { active: isActive('en') }]" @click="setLocale('en')">EN</button>
    <span class="lang-sep">|</span>
    <button :class="['lang-btn', { active: isActive('pl') }]" @click="setLocale('pl')">PL</button>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'

type SupportedLocale = 'en' | 'pl'

const { locale } = useI18n()

function isActive(lang: SupportedLocale): boolean {
  return locale.value === lang
}

function setLocale(lang: SupportedLocale): void {
  locale.value = lang
}
</script>

<style scoped>
.lang-switcher {
  display: flex;
  align-items: center;
  gap: 4px;
}
.lang-btn {
  background: none;
  border: none;
  color: inherit;
  cursor: pointer;
  font-size: 0.8rem;
  opacity: 0.5;
  padding: 2px 4px;
}
.lang-btn.active {
  opacity: 1;
  font-weight: bold;
}
.lang-sep {
  opacity: 0.4;
  font-size: 0.8rem;
}
</style>
