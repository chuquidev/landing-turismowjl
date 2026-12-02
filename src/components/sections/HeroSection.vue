<template>
  <section class="hero is-dark" id="inicio" aria-labelledby="hero-title">
    <picture class="pic">
      <source media="(max-width: 899px)" :srcset="heroSmall" width="800" height="600" />
      <img :src="heroLarge" width="1440" height="810" fetchpriority="high" decoding="async"
        alt="Combi Toyota HiAce de Turismo WJL con encomiendas en el portaequipaje, avanzando por una carretera de montaña" />
    </picture>

    <div class="container copy">
      <div class="copy-in">
        <p class="eyebrow">{{ SLOGAN }}</p>
        <h1 id="hero-title">Viajamos contigo, conectamos familias.</h1>
        <p class="lead">
          Transporte de pasajeros y encomiendas entre Huarmaca, Olmos, Chiclayo y Lima. Salidas todos los días,
          asientos numerados y atención directa por WhatsApp.
        </p>

        <div class="hero-cta">
          <a href="#buscador" class="btn btn-wa"><WhatsAppIcon /> Consultar viajes</a>
          <a href="#encomiendas" class="btn btn-outline">Enviar encomienda</a>
        </div>

        <p class="route" aria-label="Ruta principal">
          <span v-for="(c, i) in cities" :key="c" :style="{ '--i': i }">{{ c }}<i v-if="i < cities.length - 1" aria-hidden="true">›</i></span>
          <em>Salidas diarias</em>
        </p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { heroSmall, heroLarge, cities } from '@/data/content.js'
import { SLOGAN } from '@/config/site.js'
import WhatsAppIcon from '@/components/ui/WhatsAppIcon.vue'
</script>

<style scoped>
.hero { display: grid; overflow: hidden; padding-bottom: 5rem; }
.pic, .copy { grid-area: 1 / 1; }

/* Móvil: la foto se funde con el azul marino y el texto sube sobre ella */
.pic { align-self: start; -webkit-mask-image: linear-gradient(to bottom, #000 62%, transparent 100%); mask-image: linear-gradient(to bottom, #000 62%, transparent 100%); }
.pic img { display: block; width: 100%; height: auto; aspect-ratio: 4 / 3; object-fit: cover; object-position: 55% 50%; }
.copy { align-self: end; z-index: 1; padding-top: 62vw; }
.copy-in { max-width: 34rem; }
.copy h1 { line-height: .98; margin-bottom: 1rem; }
.lead { color: #e3e9f7; max-width: 40ch; }
.hero-cta { display: flex; flex-direction: column; gap: .75rem; margin-top: 1.5rem; }

.route span { display: inline-block; }
.route { display: flex; flex-wrap: wrap; align-items: center; gap: .25rem .6rem; margin-top: 1.75rem; font-family: var(--font-head); font-weight: 700; font-size: 1.3rem; }
.route i { font-style: normal; margin-left: .6rem; color: #ff7078; }
.route em { font-style: normal; font-family: var(--font-body); font-weight: 600; font-size: .8125rem; letter-spacing: .1em; text-transform: uppercase; background: var(--red); padding: .25rem .6rem; border-radius: 3px; margin-left: .4rem; }

@media (min-width: 600px) { .hero-cta { flex-direction: row; } }

/* Entrada suave del texto (solo opacidad y desplazamiento; la foto no se anima para no retrasar la carga) */
@media (prefers-reduced-motion: no-preference) {
  .copy-in > * { animation: rise .7s cubic-bezier(.2, .7, .2, 1) both; }
  .copy-in > :nth-child(1) { animation-delay: .05s; }
  .copy-in > :nth-child(2) { animation-delay: .15s; }
  .copy-in > :nth-child(3) { animation-delay: .3s; }
  .copy-in > :nth-child(4) { animation-delay: .42s; }
  .route span { animation: rise .6s cubic-bezier(.2, .7, .2, 1) both; animation-delay: calc(.55s + var(--i, 0) * .09s); }
  .route em { animation: rise .6s cubic-bezier(.2, .7, .2, 1) both; animation-delay: .95s; }
  .pic img { animation: settle 1.4s cubic-bezier(.2, .7, .2, 1) both; }
}
@keyframes rise { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: none; } }
@keyframes settle { from { transform: scale(1.04); } to { transform: none; } }

/* Escritorio: la foto ocupa la derecha y se funde con el fondo; el texto queda a la izquierda */
@media (min-width: 900px) {
  .hero { min-height: 0; padding-bottom: 0; }
  .pic { align-self: center; justify-self: end; width: 72%; -webkit-mask-image: linear-gradient(to right, transparent 0%, #000 30%); mask-image: linear-gradient(to right, transparent 0%, #000 30%); }
  .pic img { aspect-ratio: 16 / 9; object-position: center; }
  .copy { align-self: center; padding-block: 3rem 4rem; width: 100%; }
  .copy-in { max-width: 26rem; }
  .copy h1 { font-size: clamp(2.8rem, 3.7vw, 4.2rem); max-width: 13ch; text-shadow: 0 1px 14px rgba(8, 15, 38, .6); }
  .route { font-size: 1.4rem; }
}
@media (min-width: 1100px) {
  .copy-in { max-width: 40rem; }
  .copy h1 { max-width: 20ch; }
}
</style>
