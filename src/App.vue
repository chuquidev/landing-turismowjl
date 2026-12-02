<template>
  <a href="#contenido" class="skip-link">Saltar al contenido</a>

  <NavBar />

  <main id="contenido">
    <HeroSection />
    <RouteSearch />
    <ServicesSection />
    <RouteSection />
    <EncomiendasSection />
    <FleetSection />
    <WhySection />
    <AboutSection />
    <FaqSection />
    <ContactSection />
  </main>

  <FooterSection />

  <BackToTop />

  <!-- Móvil: barra inferior de contacto. Escritorio: botón flotante de WhatsApp -->
  <div class="bar">
    <a :href="`tel:+${PHONE_E164}`" class="btn btn-outline-bar"><UiIcon name="phone" /> Llamar</a>
    <a :href="waLinks.general" class="btn btn-wa" target="_blank" rel="noopener noreferrer"><WhatsAppIcon /> WhatsApp</a>
  </div>
  <a :href="waLinks.general" class="wa-float" target="_blank" rel="noopener noreferrer"
    aria-label="Escribir a Turismo WJL por WhatsApp">
    <WhatsAppIcon />
  </a>
</template>

<script setup>
import NavBar from '@/components/layout/NavBar.vue'
import FooterSection from '@/components/layout/FooterSection.vue'
import HeroSection from '@/components/sections/HeroSection.vue'
import RouteSearch from '@/components/sections/RouteSearch.vue'
import ServicesSection from '@/components/sections/ServicesSection.vue'
import RouteSection from '@/components/sections/RouteSection.vue'
import EncomiendasSection from '@/components/sections/EncomiendasSection.vue'
import FleetSection from '@/components/sections/FleetSection.vue'
import WhySection from '@/components/sections/WhySection.vue'
import AboutSection from '@/components/sections/AboutSection.vue'
import FaqSection from '@/components/sections/FaqSection.vue'
import BackToTop from '@/components/ui/BackToTop.vue'
import ContactSection from '@/components/sections/ContactSection.vue'
import WhatsAppIcon from '@/components/ui/WhatsAppIcon.vue'
import UiIcon from '@/components/ui/UiIcon.vue'
import { waLinks } from '@/data/content.js'
import { PHONE_E164 } from '@/config/site.js'
</script>

<style>
.bar {
  position: fixed; left: 0; right: 0; bottom: 0; z-index: 900;
  display: grid; grid-template-columns: 1fr 1.4fr; gap: .5rem;
  padding: .5rem var(--gutter) max(.5rem, env(safe-area-inset-bottom));
  background: #fff; border-top: 1px solid var(--line);
}
.bar .btn { min-height: 48px; }
/* Con el menú abierto se oculta la barra inferior para no tapar los botones del panel */
.bar[inert], .wa-float[inert] { visibility: hidden; }
.btn-outline-bar { border-color: var(--ink); color: var(--ink); background: #fff; }
body { padding-bottom: 66px; }

.wa-float {
  display: none; position: fixed; right: 1.25rem; bottom: 1.25rem; z-index: 900;
  width: 58px; height: 58px; border-radius: 50%;
  background: var(--wa); color: #fff;
  align-items: center; justify-content: center;
  box-shadow: 0 2px 10px rgba(0, 0, 0, .3);
  transition: background-color .2s;
}
.wa-float:hover { background: var(--wa-dark); }
.wa-float svg { width: 30px; height: 30px; }

/* Pulso discreto: solo unas pocas veces y luego queda quieto */
@media (prefers-reduced-motion: no-preference) {
  .wa-float, .bar .btn-wa { animation: wa-pulse 1.8s ease-out 2.5s 3; }
  @keyframes wa-pulse {
    0% { box-shadow: 0 0 0 0 rgba(37, 211, 102, .55); }
    70%, 100% { box-shadow: 0 0 0 16px rgba(37, 211, 102, 0); }
  }
}

@media (min-width: 760px) {
  .bar { display: none; }
  body { padding-bottom: 0; }
  .wa-float { display: flex; }
}
</style>
