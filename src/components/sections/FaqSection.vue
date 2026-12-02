<template>
  <section id="preguntas" class="section section--surface" aria-labelledby="faq-title">
    <div class="container">
      <header class="head">
        <p class="eyebrow">Preguntas frecuentes</p>
        <h2 id="faq-title">Lo que más nos consultan</h2>
      </header>

      <div class="faq">
        <details v-for="f in faqs" :key="f.q">
          <summary>
            <span>{{ f.q }}</span>
            <i aria-hidden="true"></i>
          </summary>
          <div class="ans">
            <p v-for="(line, i) in f.a" :key="i">{{ line }}</p>
            <ul v-if="f.list">
              <li v-for="item in f.list" :key="item">{{ item }}</li>
            </ul>
            <a v-if="f.link" :href="f.link.href" :target="f.link.external ? '_blank' : null"
              :rel="f.link.external ? 'noopener noreferrer' : null" class="more">{{ f.link.label }} →</a>
          </div>
        </details>
      </div>
    </div>
  </section>
</template>

<script setup>
import { departures, stops, waLinks } from '@/data/content.js'
import { PHONE_DISPLAY, PHONE2_DISPLAY } from '@/config/site.js'

const faqs = [
  {
    q: '¿Cómo reservo mi pasaje?',
    a: [
      'Usa el buscador "Consulta tu viaje": elige origen, destino y fecha, y se abrirá WhatsApp con tu consulta ya escrita.',
      'Nuestro equipo te confirma la disponibilidad y tu asiento por ese mismo chat.',
    ],
    link: { label: 'Ir al buscador', href: '#buscador' },
  },
  {
    q: '¿A qué hora salen las combis?',
    a: ['Estos son los horarios publicados de las salidas diarias:'],
    list: departures.map((d) => `${d.route}: ${d.times.join(' · ')}`),
    link: { label: 'Consultar otros horarios por WhatsApp', href: waLinks.horarios, external: true },
  },
  {
    q: '¿Dónde están los paraderos?',
    a: [],
    list: stops.map((s) => `${s.city}: ${s.place} (${s.detail})`),
    link: { label: 'Ver cómo llegar', href: '#contacto' },
  },
  {
    q: '¿Cómo envío una encomienda?',
    a: [
      'Escríbenos por WhatsApp con el origen, el destino y lo que quieres enviar. Te indicamos dónde entregarlo y las condiciones del servicio.',
      'Cada paquete se registra antes de cargarlo y viaja asegurado con red en el portaequipaje.',
    ],
    link: { label: 'Consultar por encomiendas', href: waLinks.encomiendas, external: true },
  },
  {
    q: '¿Cómo consulto el estado de mi encomienda?',
    a: [`Escríbenos por WhatsApp o llámanos al ${PHONE_DISPLAY} o al ${PHONE2_DISPLAY}, y te informamos por tu envío.`],
    link: { label: 'Preguntar por mi envío', href: waLinks.estado, external: true },
  },
  {
    q: '¿Atienden giros?',
    a: ['Sí. Escríbenos o llámanos para saber cómo enviar o recibir un giro y conocer las condiciones.'],
    link: { label: 'Consultar por giros', href: waLinks.giros, external: true },
  },
]
</script>

<style scoped>
.faq { display: grid; gap: .75rem; align-items: start; }
@media (min-width: 900px) { .faq { grid-template-columns: 1fr 1fr; gap: 1rem 1.25rem; } }
details { background: var(--bg); border: 1px solid var(--line); border-radius: var(--radius); }
details[open] { border-color: #b9c2d6; }
summary {
  display: flex; align-items: center; justify-content: space-between; gap: 1rem;
  min-height: 56px; padding: .75rem 1.1rem; cursor: pointer; list-style: none;
  font-weight: 600; font-size: 1.0625rem;
}
summary::-webkit-details-marker { display: none; }
summary:hover { color: var(--blue); }
summary i { position: relative; flex: none; width: 14px; height: 14px; }
summary i::before, summary i::after { content: ''; position: absolute; left: 0; top: 6px; width: 14px; height: 2px; background: var(--red); border-radius: 2px; transition: transform .25s; }
summary i::after { transform: rotate(90deg); }
details[open] summary i::after { transform: rotate(0); }
.ans { padding: 0 1.1rem 1.1rem; color: var(--muted); font-size: 1.0625rem; }
.ans p + p, .ans ul { margin-top: .6rem; }
.ans ul { display: grid; gap: .35rem; padding-left: 1.1rem; list-style: disc; }
.more { display: inline-flex; align-items: center; min-height: 44px; margin-top: .5rem; font-weight: 600; color: var(--blue); text-underline-offset: 4px; }
.more:hover { text-decoration: underline; }
@media (prefers-reduced-motion: no-preference) {
  details[open] .ans { animation: faq-in .3s ease both; }
  @keyframes faq-in { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: none; } }
}
</style>
