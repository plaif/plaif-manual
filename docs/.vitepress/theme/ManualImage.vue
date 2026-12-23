<script setup lang="ts">
import { withBase } from "vitepress"
import { ref } from 'vue'
import { Maximize2, X } from '@lucide/vue'
defineProps<{src:string,caption:string}>()
const modal = ref<HTMLDialogElement>()
</script>

<template>
  <figure>
    <button :aria-label="caption+' 확대'" @click="modal?.showModal()">
      <img :src="withBase(src)" :alt="caption" loading="lazy">
      <Maximize2 :size="28"/>
    </button>
    <figcaption>{{ caption }}</figcaption>
    <dialog ref="modal" :aria-label="caption" @click="modal?.close()">
      <button aria-label="닫기"><X/></button>
      <img :src="withBase(src)" :alt="caption" loading="lazy">
    </dialog>
  </figure>
</template>

<style scoped>
figure {text-align:center;margin:28px 0}
figure > button {position:relative;cursor:zoom-in;max-width:100%}
figure > button img {border-radius:10px;max-height:540px;width:auto;object-fit:contain}
figure > button svg, dialog button {position:absolute;right:8px;top:8px;background:#152438d9;color:white;padding:6px;border-radius:8px}
figcaption {font-size:14px;color:var(--vp-c-text-2)}
dialog {margin:auto;padding:0;max-width:96vw;max-height:94dvh;background:none;cursor:zoom-out}
dialog img {max-width:none;width:auto;min-width:min(480px,95vw);max-height:none}
dialog button {position:fixed;top:12px;right:22px}
dialog::backdrop {background:#030b1cd9}
:global(body:has(dialog[open])) {overflow:hidden}
</style>
