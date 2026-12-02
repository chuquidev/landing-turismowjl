<template>
  <section id="encomiendas" class="section section--surface" aria-labelledby="enc-title">
    <div class="container grid">
      <div class="intro">
        <p class="eyebrow">Encomiendas</p>
        <h2 id="enc-title">Envía tu paquete en cuatro pasos</h2>
        <p class="lead">
          Tus envíos merecen llegar con confianza. Llevamos encomiendas por la ruta Huarmaca – Olmos – Chiclayo – Lima.
        </p>
        <img :src="encomiendasPhoto" width="800" height="533" loading="lazy" decoding="async"
          alt="Combi de Turismo WJL de noche con encomiendas aseguradas en el techo" />
      </div>

      <div>
        <ol class="steps">
          <li v-for="(s, i) in encomiendaSteps" :key="s.title">
            <span class="num" aria-hidden="true">{{ i + 1 }}</span>
            <div>
              <h3>{{ s.title }}</h3>
              <p>{{ s.text }}</p>
            </div>
          </li>
        </ol>

        <div class="cta">
          <a :href="waLinks.encomiendas" class="btn btn-wa" target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon /> Consultar por encomiendas
          </a>
          <a :href="waLinks.estado" class="btn btn-outline" target="_blank" rel="noopener noreferrer">Consultar el estado de un envío</a>
        </div>

        <p class="where">
          <strong>Dónde entregar:</strong> atendemos en Las 5 Esquinas (Huarmaca) y Parque de los Mecánicos (Chiclayo).
          Confirma con nosotros el punto de recepción antes de llevar tu paquete.
        </p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { encomiendaSteps, encomiendasPhoto, waLinks } from '@/data/content.js'
import WhatsAppIcon from '@/components/ui/WhatsAppIcon.vue'
</script>

<style scoped>
.grid { display: grid; gap: 2.5rem; }
.intro img { display: none; width: 100%; aspect-ratio: 4 / 3; object-fit: cover; object-position: center; border-radius: var(--radius); margin-top: 2rem; }
.intro .lead { margin-top: 1rem; }

.steps { border-top: 1px solid var(--line); }
.steps li { display: grid; grid-template-columns: 3rem 1fr; gap: 1rem; padding: 1.25rem 0; border-bottom: 1px solid var(--line); }
.num { display: grid; place-items: center; width: 2.75rem; height: 2.75rem; background: var(--blue); color: #fff; border-radius: 50%; font-family: var(--font-head); font-weight: 700; font-size: 1.4rem; }
.steps h3 { font-size: 1.5rem; }
.steps p { color: var(--muted); margin-top: .2rem; }

.cta { display: flex; flex-direction: column; gap: .75rem; margin-top: 1.75rem; }
.where { margin-top: 1.5rem; color: var(--muted); font-size: 1rem; }
.where strong { color: var(--ink); }

@media (min-width: 600px) { .cta { flex-direction: row; flex-wrap: wrap; } }
@media (min-width: 900px) {
  .grid { grid-template-columns: 5fr 6fr; gap: 4.5rem; align-items: start; }
  .intro img { display: block; }
}
</style>
