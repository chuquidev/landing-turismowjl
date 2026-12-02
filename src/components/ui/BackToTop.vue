<template>
  <button type="button" class="to-top" :class="{ show }" :tabindex="show ? 0 : -1" :aria-hidden="show ? null : 'true'"
    aria-label="Volver arriba" @click="goTop">
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.25"
      stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
      <path d="m18 15-6-6-6 6" />
    </svg>
  </button>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const show = ref(false)
let ticking = false

function update() {
  show.value = window.scrollY > 700
  ticking = false
}
function onScroll() {
  if (!ticking) {
    ticking = true
    requestAnimationFrame(update)
  }
}
function goTop() {
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' })
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  update()
})
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<style scoped>
/* Solo en móvil: sobre la barra inferior de contacto */
.to-top {
  position: fixed; right: var(--gutter); bottom: calc(66px + 12px + env(safe-area-inset-bottom)); z-index: 890;
  display: grid; place-items: center; width: 46px; height: 46px;
  background: var(--navy); color: #fff; border: 0; border-radius: 50%; cursor: pointer;
  box-shadow: 0 2px 10px rgba(11, 22, 48, .35);
  opacity: 0; visibility: hidden; transform: translateY(10px);
  transition: opacity .25s, transform .25s, visibility .25s;
}
.to-top.show { opacity: 1; visibility: visible; transform: none; }
.to-top:active { transform: scale(.94); }
.to-top[inert] { visibility: hidden; }
@media (min-width: 760px) { .to-top { display: none; } }
@media (prefers-reduced-motion: reduce) { .to-top { transition: none; } }
</style>
