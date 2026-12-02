<template>
  <footer class="footer on-dark">
    <div class="container top">
      <div class="brand">
        <img :src="logo" width="720" height="449" alt="Turismo WJL E.I.R.L." loading="lazy" />
        <p class="slogan">{{ SLOGAN }}</p>
        <p class="about">Transporte de pasajeros, encomiendas y giros entre Huarmaca, Olmos, Chiclayo y Lima.</p>
      </div>

      <nav aria-label="Navegación del pie">
        <h2>Navegación</h2>
        <ul>
          <li><a href="#inicio">Inicio</a></li>
          <li><a href="#ruta">Nuestras rutas</a></li>
          <li><a href="#flota">Nuestra flota</a></li>
          <li><a href="#nosotros">Nuestra empresa</a></li>
          <li><a href="#contacto">Contacto</a></li>
        </ul>
      </nav>

      <nav aria-label="Servicios">
        <h2>Servicios</h2>
        <ul>
          <li><a href="#pasajeros">Transporte de pasajeros</a></li>
          <li><a href="#encomiendas">Encomiendas</a></li>
          <li><a href="#giros">Giros</a></li>
        </ul>
        <h2 class="gap">Rutas</h2>
        <p class="routes">Huarmaca · Olmos · Chiclayo · Lima</p>
      </nav>

      <div>
        <h2>Contacto</h2>
        <ul class="icons">
          <li><a :href="waLinks.general" target="_blank" rel="noopener noreferrer"><WhatsAppIcon /> <span>WhatsApp <small>{{ PHONE_DISPLAY }}</small></span></a></li>
          <li><a :href="`tel:+${PHONE_E164}`"><UiIcon name="phone" /> <span>Llamar <small>{{ PHONE_DISPLAY }}</small></span></a></li>
          <li><a :href="`tel:+${PHONE2_E164}`"><UiIcon name="phone" /> <span>Llamar <small>{{ PHONE2_DISPLAY }}</small></span></a></li>
          <li><a :href="`mailto:${EMAIL}`"><UiIcon name="mail" /> <span>Correo <small>{{ EMAIL }}</small></span></a></li>
        </ul>
      </div>

      <div>
        <h2>Síguenos</h2>
        <ul class="icons">
          <li><a :href="SOCIAL.facebook" target="_blank" rel="noopener noreferrer"><UiIcon name="facebook" /> <span>Facebook</span></a></li>
          <li><a :href="SOCIAL.instagram" target="_blank" rel="noopener noreferrer"><UiIcon name="instagram" /> <span>Instagram</span></a></li>
          <li><a :href="SOCIAL.tiktok" target="_blank" rel="noopener noreferrer"><UiIcon name="tiktok" /> <span>TikTok</span></a></li>
        </ul>
      </div>
    </div>

    <div class="container bottom">
      <p>© {{ year }} {{ COMPANY }} — Todos los derechos reservados.</p>
    </div>
  </footer>
</template>

<script setup>
import { logo, waLinks } from '@/data/content.js'
import UiIcon from '@/components/ui/UiIcon.vue'
import WhatsAppIcon from '@/components/ui/WhatsAppIcon.vue'
import { COMPANY, SLOGAN, PHONE_E164, PHONE_DISPLAY, PHONE2_E164, PHONE2_DISPLAY, EMAIL, SOCIAL } from '@/config/site.js'

const year = new Date().getFullYear()
</script>

<style scoped>
.footer { background: var(--navy); color: #fff; padding-top: 3.5rem; }
.top { display: grid; gap: 2rem; padding-bottom: 2.5rem; }
.gap { margin-top: 1.25rem; }
.routes { color: rgba(255, 255, 255, .85); font-size: 1rem; max-width: 22ch; }
.brand img { width: 150px; height: auto; background: #fff; padding: 6px; border-radius: 4px; }
.slogan { margin-top: 1rem; font-family: var(--font-head); font-weight: 700; font-size: 1.35rem; }
.about { margin-top: .5rem; color: rgba(255, 255, 255, .8); max-width: 36ch; font-size: 1rem; }

h2 { font-family: var(--font-body); font-size: .875rem; font-weight: 600; letter-spacing: .1em; text-transform: uppercase; color: rgba(255, 255, 255, .7); margin-bottom: .6rem; }
li a { display: inline-flex; align-items: center; min-height: 40px; text-underline-offset: 4px; overflow-wrap: anywhere; }
li a:hover { text-decoration: underline; }
.icons li a { gap: .65rem; padding-block: .3rem; align-items: center; }
.icons svg { flex: none; width: 22px; height: 22px; color: #fff; }
.icons small { display: block; font-size: .875rem; color: rgba(255, 255, 255, .75); }

.bottom { border-top: 1px solid rgba(255, 255, 255, .2); padding-block: 1.25rem; font-size: .9375rem; color: rgba(255, 255, 255, .8); }

@media (min-width: 560px) { .top { grid-template-columns: 1fr 1fr; } .brand { grid-column: 1 / -1; } }
@media (min-width: 900px) { .top { grid-template-columns: 1.6fr 1fr 1fr 1.3fr 1fr; gap: 2.5rem; } .brand { grid-column: auto; } }
</style>
