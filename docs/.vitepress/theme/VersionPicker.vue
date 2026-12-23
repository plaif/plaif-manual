<script setup lang="ts">
import { computed, ref } from 'vue'
import { useData, withBase } from 'vitepress'

const { site, localeIndex, page } = useData()
const open = ref(false)
const trigger = ref<HTMLButtonElement>()
const alternatives = computed(() =>
  Object.keys(site.value.locales).filter(key => key !== localeIndex.value)
)
const label = (key: string) => 'v' + site.value.locales[key].themeConfig!.manualVersion

function closeOnBlur(event: FocusEvent) {
  if (!(event.currentTarget as HTMLElement).contains(event.relatedTarget as Node | null)) {
    open.value = false
  }
}

function switchVersion(key: string) {
  const prefix = key === 'root' ? '/' : '/' + key + '/'
  const path = page.value.relativePath
    .replace(/^v\d+\.\d+\.\d+\//, '')
    .replace(/(^|\/)index\.md$/, '$1')
    .replace(/\.md$/, '')
  const url = prefix + path
  const sidebar = site.value.locales[key].themeConfig!.sidebar[prefix+'ko/']
  const exists = !path || path === 'ko/release-notes' || sidebar.some(group =>
    group.link === url || group.items?.some(item => item.link === url))
  const destination = exists ? url : prefix + 'ko/manual/'
  const extension = destination.endsWith('/') || site.value.cleanUrls ? '' : '.html'
  // Reload to start with the selected version's search index.
  window.location.assign(withBase(destination + extension) + (exists ? location.hash : ''))
}
</script>

<template>
  <div
    class="version-picker"
    @pointerenter="$event.pointerType === 'mouse' && (open = true)"
    @pointerleave="$event.pointerType === 'mouse' && (open = false)"
    @focusout="closeOnBlur"
    @keydown.esc.stop="open = false; trigger?.focus()"
  >
    <button
      ref="trigger"
      type="button"
      class="trigger"
      :aria-label="'제품 버전 선택, 현재 ' + label(localeIndex)"
      :aria-expanded="open"
      @click="open = ($event as PointerEvent).pointerType === 'mouse' || !open"
    >
      <span>{{ label(localeIndex) }}</span>
      <span class="caret" aria-hidden="true" />
    </button>
    <div class="versions" :class="{ open }">
      <p class="current" aria-current="true">{{ label(localeIndex) }}</p>
      <button v-for="key in alternatives" :key="key" type="button" @click="switchVersion(key)">
        {{ label(key) }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.version-picker {
  display: flex;
  align-items: center;
  position: relative;
  margin-right: auto;
  font-size: 14px;
  font-weight: 600;
  color: var(--vp-c-text-1);
}
.caret {
  border: 4px solid transparent;
  border-bottom: 0;
  border-top-color: currentColor;
}
.trigger {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 0 6px 0 14px;
  white-space: nowrap;
  height: var(--vp-nav-height);
  transition: color .25s;
}
.trigger:hover { color: var(--vp-c-text-2); }
button:focus-visible { outline: 2px solid var(--vp-c-brand-1); }
.versions {
  position: absolute;
  top: calc(var(--vp-nav-height) / 2 + 20px);
  right: 0;
  min-width: 128px;
  max-height: calc(100dvh - var(--vp-nav-height));
  overflow-y: auto;
  padding: 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg-elv);
  box-shadow: var(--vp-shadow-3);
  opacity: 0;
  visibility: hidden;
  transition: opacity .25s, visibility .25s;
}
.versions.open { opacity: 1; visibility: visible; }
.current, .versions button {
  padding: 0 12px;
  line-height: 32px;
  white-space: nowrap;
}
.current { font-weight: 700; }
.versions button {
  display: block;
  width: 100%;
  text-align: left;
  border-radius: 6px;
  transition: color .25s, background-color .25s;
}
.versions button:hover, .versions button:focus-visible {
  color: var(--vp-c-brand-1);
  background: var(--vp-c-default-soft);
}
@media (max-width: 380px) {
  .trigger { padding: 0 4px 0 8px; font-size: 13px; }
}
</style>
