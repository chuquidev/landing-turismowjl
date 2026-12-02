<template>
  <header class="header">
    <div class="container header-in">
      <a href="#inicio" class="logo" @click="open = false">
        <img :src="logoMark" width="480" height="215" alt="Turismo WJL E.I.R.L. — Uniendo Familias, ir al inicio" />
      </a>

      <nav class="nav" aria-label="Principal">
        <ul>
          <li v-for="l in navLinks" :key="l.href">
            <a :href="l.href" :aria-current="active === l.href ? 'true' : null">{{ l.label }}</a>
          </li>
        </ul>
      </nav>

      <div class="actions">
        <a :href="waLinks.general" class="btn btn-wa header-wa" target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon /> <span class="long">Consultar por WhatsApp</span><span class="short">WhatsApp</span>
        </a>

        <button ref="burger" class="burger" type="button" :aria-expanded="open" aria-controls="menu-movil"
          @click="open = !open">
          <span class="sr-only">{{ open ? 'Cerrar menú' : 'Abrir menú' }}</span>
          <span class="bars" aria-hidden="true"><i></i><i></i><i></i></span>
        </button>
      </div>
    </div>

    <Transition name="scrim">
      <div v-show="open" class="scrim" aria-hidden="true" @click="open = false"></div>
    </Transition>

    <Transition name="drawer">
    <nav v-show="open" id="menu-movil" class="mobile" aria-label="Principal (móvil)">
      <ul>
        <li v-for="l in navLinks" :key="l.href">
          <a :href="l.href" :aria-current="active === l.href ? 'true' : null" @click="open = false">
            {{ l.label }}<span aria-hidden="true">→</span>
          </a>
        </li>
      </ul>

      <div class="m-actions">
        <a :href="waLinks.general" class="btn btn-wa" target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon /> WhatsApp
        </a>
        <a :href="`tel:+${PHONE_E164}`" class="btn btn-outline"><UiIcon name="phone" /> Llamar</a>
      </div>
    </nav>
    </Transition>
  </header>
</template>

<script setup>
import { ref, watch, onMounted, onUnmounted } from 'vue'
import { navLinks, logoMark, waLinks } from '@/data/content.js'
import { PHONE_E164 } from '@/config/site.js'
import WhatsAppIcon from '@/components/ui/WhatsAppIcon.vue'
import UiIcon from '@/components/ui/UiIcon.vue'

const open = ref(false)
const burger = ref(null)
const active = ref('')

// Con el menú abierto: sin scroll de fondo y sin foco en el resto de la página
watch(open, (v) => {
  document.body.style.overflow = v ? 'hidden' : ''
  document.querySelectorAll('main, footer, .bar, .wa-float, .to-top').forEach((el) => {
    if (v) el.setAttribute('inert', '')
    else el.removeAttribute('inert')
  })
})

function onKey(e) {
  if (e.key === 'Escape' && open.value) {
    open.value = false
    burger.value?.focus()
  }
}

let mq, io
function onMq(e) { if (e.matches) open.value = false }

onMounted(() => {
  window.addEventListener('keydown', onKey)
  mq = window.matchMedia('(min-width: 1100px)')
  mq.addEventListener('change', onMq)

  // Resalta la sección visible
  const targets = navLinks.map((l) => document.querySelector(l.href)).filter(Boolean)
  if ('IntersectionObserver' in window && targets.length) {
    io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) active.value = '#' + en.target.id })
    }, { rootMargin: '-35% 0px -60% 0px' })
    targets.forEach((t) => io.observe(t))
  }
})

onUnmounted(() => {
  window.removeEventListener('keydown', onKey)
  mq?.removeEventListener('change', onMq)
  io?.disconnect()
  document.body.style.overflow = ''
})
</script>

<style scoped>
.header { position: sticky; top: 0; z-index: 100; background: #fff; border-bottom: 1px solid var(--line); }
.header-in { height: var(--header-h); display: flex; align-items: center; justify-content: space-between; gap: 1rem; }

.logo { display: flex; align-items: center; flex-shrink: 0; min-height: 48px; }
.logo img { height: 46px; width: auto; }

.nav { display: none; }
.nav ul { display: flex; gap: clamp(1rem, 1.8vw, 1.75rem); }
.nav a { position: relative; display: inline-flex; align-items: center; min-height: 44px; font-weight: 500; text-decoration: none; }
.nav a::after { content: ''; position: absolute; left: 0; right: 0; bottom: 6px; height: 2px; background: var(--red); transform: scaleX(0); transform-origin: left; transition: transform .2s; }
.nav a:hover::after, .nav a[aria-current='true']::after { transform: scaleX(1); }
.nav a[aria-current='true'] { font-weight: 600; }

.actions { display: flex; align-items: center; gap: .75rem; }
.header-wa { display: none; min-height: 44px; padding-inline: 1.1rem; }
.header-wa .short { display: inline; }
.header-wa .long { display: none; }

/* Botón hamburguesa → X */
.burger { display: grid; place-items: center; width: 48px; height: 48px; background: #fff; border: 1.5px solid #b9c2d6; border-radius: var(--radius); cursor: pointer; }
.bars { position: relative; width: 22px; height: 16px; }
.bars i { position: absolute; left: 0; width: 100%; height: 2px; background: var(--ink); border-radius: 2px; transition: transform .2s, opacity .2s, top .2s; }
.bars i:nth-child(1) { top: 0; }
.bars i:nth-child(2) { top: 7px; }
.bars i:nth-child(3) { top: 14px; }
.burger[aria-expanded='true'] .bars i:nth-child(1) { top: 7px; transform: rotate(45deg); }
.burger[aria-expanded='true'] .bars i:nth-child(2) { opacity: 0; }
.burger[aria-expanded='true'] .bars i:nth-child(3) { top: 7px; transform: rotate(-45deg); }

/* Panel móvil: cajón lateral (70 % del ancho) que se desliza desde la derecha */
.scrim { position: fixed; top: var(--header-h); left: 0; right: 0; bottom: 0; z-index: 98; background: rgba(11, 22, 48, .55); }
.mobile { position: fixed; top: var(--header-h); right: 0; bottom: 0; z-index: 99; width: 70%; min-width: 16rem; max-width: 24rem; display: flex; flex-direction: column; padding: .5rem 1.25rem max(1.5rem, env(safe-area-inset-bottom)); background: #fff; box-shadow: -12px 0 32px rgba(11, 22, 48, .22); overflow-y: auto; overscroll-behavior: contain; }
.mobile ul { flex: 1 0 auto; }
.mobile li a { display: flex; align-items: center; justify-content: space-between; min-height: 56px; font-family: var(--font-head); font-weight: 700; font-size: 1.5rem; text-decoration: none; border-bottom: 1px solid var(--line); }
.mobile li a span { color: var(--red); font-family: var(--font-body); font-size: 1.25rem; transition: transform .2s; }
.mobile li a:hover span { transform: translateX(4px); }
.mobile li a[aria-current='true'] { color: var(--blue); }
.m-actions { display: grid; gap: .75rem; padding-top: 1.25rem; }

/* Animación de entrada/salida (solo si el usuario no pidió menos movimiento) */
.drawer-enter-active, .drawer-leave-active { transition: transform .3s cubic-bezier(.22, 1, .36, 1), opacity .3s; }
.drawer-enter-from, .drawer-leave-to { transform: translateX(100%); opacity: .6; }
.scrim-enter-active, .scrim-leave-active { transition: opacity .3s; }
.scrim-enter-from, .scrim-leave-to { opacity: 0; }
.drawer-enter-active li, .drawer-enter-active .m-actions { animation: item-in .4s .08s both; }
@keyframes item-in { from { opacity: 0; transform: translateX(16px); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) {
  .drawer-enter-active, .drawer-leave-active, .scrim-enter-active, .scrim-leave-active { transition: none; }
  .drawer-enter-active li, .drawer-enter-active .m-actions { animation: none; }
}

@media (min-width: 600px) { .header-wa { display: inline-flex; } .logo img { height: 50px; } }

@media (min-width: 1100px) {
  :root { --header-h: 80px; }
  .logo img { height: 58px; }
  .nav { display: block; }
  .burger, .mobile, .scrim { display: none !important; }
}
@media (min-width: 1280px) {
  .header-wa .long { display: inline; }
  .header-wa .short { display: none; }
}
</style>
