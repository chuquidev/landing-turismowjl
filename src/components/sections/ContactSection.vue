<template>
  <section id="contacto" class="contact on-dark" aria-labelledby="contacto-title">
    <div class="container grid">
      <div>
        <p class="eyebrow">Contacto</p>
        <h2 id="contacto-title">Escríbenos y te respondemos</h2>
        <p class="lead">
          La forma más rápida de consultar viajes, encomiendas y giros es por WhatsApp. También puedes llamarnos.
        </p>

        <div class="actions">
          <a :href="waLinks.general" class="btn btn-wa" target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon /> Contactar por WhatsApp
          </a>
          <a :href="`tel:+${PHONE_E164}`" class="btn btn-outline-light"><UiIcon name="phone" /> Llamar</a>
        </div>

        <ul class="quick" aria-label="Consultas rápidas por WhatsApp">
          <li><a :href="waLinks.horarios" target="_blank" rel="noopener noreferrer">Consultar horarios</a></li>
          <li><a :href="waLinks.encomiendas" target="_blank" rel="noopener noreferrer">Consultar por encomiendas</a></li>
          <li><a :href="waLinks.giros" target="_blank" rel="noopener noreferrer">Consultar por giros</a></li>
        </ul>
      </div>

      <dl class="data">
        <div>
          <dt>Teléfonos y WhatsApp</dt>
          <dd class="phones">
            <a :href="`tel:+${PHONE_E164}`">{{ PHONE_DISPLAY }}</a>
            <a :href="`tel:+${PHONE2_E164}`">{{ PHONE2_DISPLAY }}</a>
          </dd>
        </div>
        <div>
          <dt>Correo</dt>
          <dd><a :href="`mailto:${EMAIL}`">{{ EMAIL }}</a></dd>
        </div>
        <div>
          <dt>Dirección en Chiclayo</dt>
          <dd>{{ address.line }}</dd>
        </div>
        <div>
          <dt>Atención</dt>
          <dd>{{ HOURS }}</dd>
        </div>
        <div>
          <dt>Redes sociales</dt>
          <dd class="social">
            <a :href="SOCIAL.facebook" target="_blank" rel="noopener noreferrer">Facebook</a>
            <a :href="SOCIAL.instagram" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a :href="SOCIAL.tiktok" target="_blank" rel="noopener noreferrer">TikTok</a>
          </dd>
        </div>
      </dl>
    </div>

    <div class="container map">
      <h3>Cómo llegar</h3>
      <ul class="places">
        <li v-for="p in stops" :key="p.city">
          <p class="pc">{{ p.city }}</p>
          <p class="pp">{{ p.place }}</p>
          <a :href="p.mapUrl" target="_blank" rel="noopener noreferrer" class="btn btn-outline-light">
            Abrir en Google Maps<span class="sr-only">: {{ p.place }}, {{ p.city }}</span>
          </a>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup>
import { waLinks, stops, address } from '@/data/content.js'
import { PHONE_E164, PHONE_DISPLAY, PHONE2_E164, PHONE2_DISPLAY, EMAIL, HOURS, SOCIAL } from '@/config/site.js'
import WhatsAppIcon from '@/components/ui/WhatsAppIcon.vue'
import UiIcon from '@/components/ui/UiIcon.vue'
</script>

<style scoped>
.contact { background: var(--blue); color: #fff; border-top: 6px solid var(--red); padding-block: clamp(3.5rem, 8vw, 6rem); }
.contact .eyebrow { color: #fff; opacity: .9; }
.contact .lead { color: rgba(255, 255, 255, .92); margin-top: 1rem; }
.grid { display: grid; gap: 2.5rem; }

.actions { display: flex; flex-direction: column; gap: .75rem; margin-top: 1.75rem; }
.btn-outline-light { border-color: #fff; color: #fff; background: transparent; }
.btn-outline-light:hover { background: #fff; color: var(--blue); }

.quick { margin-top: 1.75rem; border-top: 1px solid rgba(255, 255, 255, .3); }
.quick a { display: flex; align-items: center; justify-content: space-between; min-height: 52px; font-weight: 600; text-decoration: none; border-bottom: 1px solid rgba(255, 255, 255, .3); }
.quick a::after { content: '→'; }
.quick a:hover { text-decoration: underline; text-underline-offset: 4px; }

.data div { padding: 1rem 0; border-bottom: 1px solid rgba(255, 255, 255, .3); }
.data div:first-child { border-top: 1px solid rgba(255, 255, 255, .3); }
.data dt { font-size: .875rem; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; opacity: .85; margin-bottom: .2rem; }
.data dd { overflow-wrap: anywhere; }
.data a { text-underline-offset: 4px; }
.phones { display: flex; flex-wrap: wrap; gap: .25rem 1.5rem; }
.phones a, .social a { display: inline-flex; align-items: center; min-height: 44px; }
.social { display: flex; gap: 1.5rem; }

.map { margin-top: 3rem; }
.map h3 { margin-bottom: 1rem; }
.places { display: grid; gap: 1.25rem; }
.places li { padding: 1.25rem; border: 1px solid rgba(255, 255, 255, .3); border-radius: var(--radius); display: grid; gap: .25rem; justify-items: start; }
.pc { font-size: .875rem; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; opacity: .85; }
.pp { font-family: var(--font-head); font-weight: 700; font-size: 1.75rem; line-height: 1.1; margin-bottom: .75rem; }

@media (min-width: 600px) { .actions { flex-direction: row; flex-wrap: wrap; } }
@media (min-width: 900px) {
  .grid { grid-template-columns: 1.1fr 1fr; gap: 5rem; align-items: start; }
  .places { grid-template-columns: 1fr 1fr; }
}
</style>
