<template>
  <section id="nosotros" class="section" aria-labelledby="nos-title">
    <div class="container grid">
      <img :src="aboutPhoto" width="1080" height="498" loading="lazy" decoding="async"
        alt="Dos combis de Turismo WJL en una carretera de montaña" />
      <div>
        <p class="eyebrow">Nuestra empresa</p>
        <h2 id="nos-title">Turismo WJL E.I.R.L.</h2>
        <p class="lead">
          Conectamos Huarmaca, Olmos, Chiclayo y Lima con transporte de pasajeros, encomiendas y giros, para que viajar y enviar lo importante sea más cercano y sencillo.
        </p>
        <p class="body">
          Somos una empresa de transporte con unidades propias y salidas diarias por la ruta. Atendemos de forma directa por WhatsApp y teléfono, y cuidamos cada viaje y cada envío como si fuera de casa.
        </p>
        <p class="motto">Nuestro lema lo dice todo: <strong>{{ SLOGAN }}.</strong></p>
        <a :href="waLinks.general" class="btn btn-outline" target="_blank" rel="noopener noreferrer">Conversar con nosotros</a>
      </div>
    </div>
  </section>
</template>

<script setup>
import { aboutPhoto, waLinks } from '@/data/content.js'
import { SLOGAN } from '@/config/site.js'
</script>

<style scoped>
.grid { display: grid; gap: 2rem; align-items: center; }
img { width: 100%; height: auto; aspect-ratio: 4 / 3; object-fit: cover; object-position: 60% center; border-radius: var(--radius); }
.body { margin: 1rem 0 0; color: var(--muted); font-size: 1.125rem; }
.motto { margin: 1rem 0 1.5rem; color: var(--muted); font-size: 1.125rem; }
.motto strong { color: var(--ink); }
@media (min-width: 900px) {
  .grid { grid-template-columns: 1.1fr 1fr; gap: 4rem; }
  img { aspect-ratio: 5 / 4; }
}
</style>
