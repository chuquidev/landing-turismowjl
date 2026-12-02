<template>
  <section id="flota" class="section" aria-labelledby="flota-title">
    <div class="container">
      <header class="head">
        <p class="eyebrow">Nuestra flota</p>
        <h2 id="flota-title">Así son nuestras unidades</h2>
        <p class="lead">Fotografías reales de las combis de Turismo WJL. Para conocer la capacidad y las características de cada unidad, consúltanos por WhatsApp.</p>
      </header>

      <ul class="gallery">
        <li v-for="u in fleet" :key="u.caption" :class="{ feature: u.feature, portrait: u.portrait }">
          <figure>
            <img :src="u.img" :alt="u.alt" :width="u.w" :height="u.h" loading="lazy" decoding="async" />
            <figcaption><strong>{{ u.caption }}</strong><span>{{ u.type }}</span></figcaption>
          </figure>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup>
import { fleet } from '@/data/content.js'
</script>

<style scoped>
.gallery { display: grid; grid-template-columns: repeat(2, 1fr); gap: .75rem; }
.gallery li { grid-column: 1 / -1; }
.gallery li.portrait { grid-column: auto; }
.gallery img { width: 100%; height: auto; object-fit: cover; border-radius: var(--radius); background: var(--surface); aspect-ratio: 16 / 9; }
.gallery .portrait img { aspect-ratio: 4 / 5; }
.gallery .feature img { aspect-ratio: 16 / 9; }
figcaption { display: flex; flex-direction: column; margin-top: .5rem; font-size: .9375rem; color: var(--muted); line-height: 1.35; }
figcaption strong { color: var(--ink); font-weight: 600; }


@media (min-width: 700px) {
  .gallery { grid-template-columns: repeat(6, 1fr); gap: 1.25rem; }
  .gallery li { grid-column: span 3; }
  .gallery li.feature { grid-column: 1 / -1; }
  .gallery li.feature img { aspect-ratio: 21 / 9; }
  .gallery li.portrait { grid-column: span 2; }
}
</style>
