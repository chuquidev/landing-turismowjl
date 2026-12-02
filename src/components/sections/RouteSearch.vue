<template>
  <section id="buscador" class="search" aria-labelledby="buscador-title">
    <div class="container">
      <form class="box" novalidate @submit.prevent="submit">
        <div class="box-head">
          <h2 id="buscador-title">Consulta tu viaje</h2>
          <p>Elige tu ruta y fecha: te abrimos WhatsApp con el mensaje listo. La disponibilidad la confirma el equipo de Turismo WJL.</p>
        </div>

        <div class="fields">
          <label>
            <span>Origen</span>
            <select v-model="origin" required :aria-invalid="!!error && !origin">
              <option value="" disabled>Selecciona</option>
              <option v-for="c in cities" :key="c" :value="c">{{ c }}</option>
            </select>
          </label>

          <label>
            <span>Destino</span>
            <select v-model="dest" required :aria-invalid="!!error && !dest">
              <option value="" disabled>Selecciona</option>
              <option v-for="c in cities" :key="c" :value="c" :disabled="c === origin">{{ c }}</option>
            </select>
          </label>

          <label>
            <span>Fecha de viaje</span>
            <input v-model="date" type="date" :min="today" required :aria-invalid="!!error && !date" />
          </label>

          <button type="submit" class="btn btn-wa"><WhatsAppIcon /> Consultar disponibilidad</button>
        </div>

        <p v-if="error" class="error" role="alert">{{ error }}</p>

        <p v-if="known" class="known" aria-live="polite">
          <strong>Salidas diarias {{ known.route }}:</strong>
          <span v-for="t in known.times" :key="t" class="chip">{{ t }}</span>
        </p>
      </form>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
import { cities, departures } from '@/data/content.js'
import { whatsappLink } from '@/config/site.js'
import WhatsAppIcon from '@/components/ui/WhatsAppIcon.vue'

const origin = ref('')
const dest = ref('')
const date = ref('')
const error = ref('')

// Fecha local (Lima) en formato AAAA-MM-DD para el atributo min
const now = new Date()
const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`

const known = computed(() =>
  departures.find((d) => d.route === `${origin.value} → ${dest.value}`) || null
)

function submit() {
  error.value = ''
  if (!origin.value || !dest.value || !date.value) {
    error.value = 'Completa origen, destino y fecha para consultar.'
    return
  }
  if (origin.value === dest.value) {
    error.value = 'El origen y el destino deben ser distintos.'
    return
  }
  if (date.value < today) {
    error.value = 'Elige una fecha de hoy en adelante.'
    return
  }
  const [y, m, d] = date.value.split('-')
  const msg = `Hola Turismo WJL, quisiera consultar disponibilidad de pasajes de ${origin.value} a ${dest.value} para el ${d}/${m}/${y}.`
  window.open(whatsappLink(msg), '_blank', 'noopener,noreferrer')
}
</script>

<style scoped>
.search { background: var(--bg); padding-bottom: 1rem; }
.box { position: relative; z-index: 2; margin-top: -3rem; background: #fff; border: 1px solid var(--line); border-top: 4px solid var(--red); border-radius: var(--radius); padding: 1.5rem 1.25rem; box-shadow: 0 2px 8px rgba(13, 27, 61, .08); }
.box-head h2 { font-size: 1.9rem; }
.box-head p { color: var(--muted); margin-top: .4rem; font-size: 1rem; max-width: 62ch; }

.fields { display: grid; gap: 1rem; margin-top: 1.25rem; }
label span { display: block; font-size: .875rem; font-weight: 600; margin-bottom: .3rem; }
select, input { width: 100%; min-height: 50px; padding: .5rem .75rem; font: 500 1rem var(--font-body); color: var(--ink); background: #fff; border: 1.5px solid #9aa6bf; border-radius: var(--radius); }
select:focus, input:focus { border-color: var(--blue); outline: 3px solid rgba(23, 53, 143, .25); outline-offset: 0; }
[aria-invalid='true'] { border-color: var(--red); }

.error { margin-top: 1rem; color: #a30d16; font-weight: 600; }
.known { margin-top: 1rem; display: flex; flex-wrap: wrap; align-items: center; gap: .5rem; color: var(--muted); }
.known strong { color: var(--ink); margin-right: .25rem; }
.chip { font-family: var(--font-head); font-weight: 700; font-size: 1.15rem; line-height: 1; padding: .4rem .6rem; border: 2px solid var(--blue); color: var(--blue); border-radius: 3px; }

@media (min-width: 900px) {
  .box { margin-top: -2.5rem; padding: 2rem; }
  .fields { grid-template-columns: 1fr 1fr 1fr auto; align-items: end; }
}
</style>
