<template>
  <section id="ruta" class="section is-dark" aria-labelledby="ruta-title">
    <div class="container">
      <header class="head">
        <p class="eyebrow">Nuestras rutas</p>
        <h2 id="ruta-title">Huarmaca, Olmos, Chiclayo y Lima</h2>
        <p class="lead">Un mismo recorrido que une las cuatro ciudades, con salidas todos los días.</p>
      </header>

      <ol class="stops-line" aria-label="Recorrido de la ruta">
        <li v-for="(s, i) in routeStops" :key="s.city">
          <span class="dot" aria-hidden="true"></span>
          <p class="city"><span class="sr-only">Parada {{ i + 1 }}: </span>{{ s.city }}</p>
          <p class="note">{{ s.note }}</p>
        </li>
      </ol>

      <div class="info">
        <section class="box" aria-labelledby="salidas-title">
          <h3 id="salidas-title">Salidas diarias</h3>
          <dl class="times">
            <div v-for="d in departures" :key="d.route">
              <dt>{{ d.route }}</dt>
              <dd><span v-for="t in d.times" :key="t" class="chip">{{ t }}</span></dd>
            </div>
          </dl>
          <p class="muted">Para Olmos y Lima, y para confirmar tu salida, consulta por WhatsApp.</p>
          <p class="hours"><strong>Atención:</strong> {{ HOURS }}</p>
          <a :href="waLinks.horarios" class="btn btn-wa" target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon /> Consultar horarios
          </a>
        </section>

        <section class="box" aria-labelledby="puntos-title">
          <h3 id="puntos-title">Puntos de atención</h3>
          <ul class="points">
            <li v-for="p in stops" :key="p.city">
              <p class="p-city">{{ p.city }}</p>
              <p class="p-place">{{ p.place }}</p>
              <p class="muted">{{ p.detail }}</p>
              <a :href="p.mapUrl" target="_blank" rel="noopener noreferrer" class="map-link">
                Cómo llegar<span class="sr-only"> a {{ p.place }}, {{ p.city }} (abre Google Maps)</span> →
              </a>
            </li>
          </ul>
          <p class="contact-line">
            <strong>Contacto:</strong>
            <a :href="`tel:+${PHONE_E164}`">{{ PHONE_DISPLAY }}</a> ·
            <a :href="`tel:+${PHONE2_E164}`">{{ PHONE2_DISPLAY }}</a>
          </p>
        </section>
      </div>
    </div>
  </section>
</template>

<script setup>
import { routeStops, departures, stops, waLinks } from '@/data/content.js'
import { HOURS, PHONE_E164, PHONE_DISPLAY, PHONE2_E164, PHONE2_DISPLAY } from '@/config/site.js'
import WhatsAppIcon from '@/components/ui/WhatsAppIcon.vue'
</script>

<style scoped>
.stops-line { position: relative; margin-bottom: 3rem; padding-left: 2.25rem; }
.stops-line::before { content: ''; position: absolute; left: 8px; top: 10px; bottom: 10px; width: 3px; background: var(--red); }
.stops-line li { position: relative; padding-bottom: 1.6rem; }
.stops-line li:last-child { padding-bottom: 0; }
.dot { position: absolute; left: -2.25rem; top: .4rem; width: 19px; height: 19px; border-radius: 50%; background: var(--bg); border: 4px solid #fff; }
.city { font-family: var(--font-head); font-weight: 700; font-size: 2rem; line-height: 1.05; }
.note { color: var(--muted); font-size: 1rem; max-width: 30ch; margin-top: .2rem; }

.info { display: grid; gap: 1.25rem; }
.box { background: var(--surface); border-radius: var(--radius); padding: 1.5rem; }
.box h3 { font-family: var(--font-body); font-size: .9375rem; font-weight: 600; letter-spacing: .1em; text-transform: uppercase; color: var(--accent); }
.muted { color: var(--muted); }

.times { margin: .5rem 0 1rem; }
.times div { display: grid; gap: .5rem; padding: .85rem 0; border-bottom: 1px solid var(--line); }
.times dt { font-weight: 600; }
.times dd { display: flex; flex-wrap: wrap; gap: .5rem; }
.chip { font-family: var(--font-head); font-weight: 700; font-size: 1.3rem; line-height: 1; padding: .45rem .7rem; background: #fff; color: var(--navy); border-radius: 3px; }
.hours { margin: 1rem 0 1.25rem; color: var(--muted); }
.hours strong, .contact-line strong { color: #fff; }

.points { display: grid; gap: 1.25rem; margin-top: .75rem; }
.points li { padding-bottom: 1.25rem; border-bottom: 1px solid var(--line); }
.p-city { font-size: .875rem; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; color: var(--muted); }
.p-place { font-family: var(--font-head); font-weight: 700; font-size: 1.75rem; line-height: 1.1; }
.map-link { display: inline-flex; align-items: center; min-height: 44px; font-weight: 600; text-underline-offset: 4px; }
.contact-line { margin-top: 1rem; color: var(--muted); }
.contact-line a { display: inline-flex; align-items: center; min-height: 40px; text-underline-offset: 4px; }

@media (min-width: 760px) {
  .stops-line { display: grid; grid-template-columns: repeat(4, 1fr); padding: 2.4rem 0 0; margin-bottom: 3.5rem; }
  .stops-line::before { left: 0; right: 0; top: 9px; bottom: auto; width: auto; height: 3px; }
  .stops-line li { padding: 0 1.5rem 0 0; }
  .dot { left: 0; top: -2.4rem; }
  .info { grid-template-columns: 1fr 1fr; gap: 1.5rem; }
  .box { padding: 2rem; }
}
</style>
