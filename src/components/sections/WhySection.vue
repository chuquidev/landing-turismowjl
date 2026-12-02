<template>
  <section class="section section--surface" aria-labelledby="why-title">
    <div class="container">
      <header class="head">
        <p class="eyebrow">¿Por qué elegir WJL?</p>
        <h2 id="why-title">Un servicio cercano, en una ruta que conocemos</h2>
      </header>

      <ul class="list">
        <li v-for="b in benefits" :key="b.title">
          <UiIcon :name="b.icon" class="ico" />
          <div>
            <h3>{{ b.title }}</h3>
            <p>{{ b.text }}</p>
          </div>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup>
import { benefits } from '@/data/content.js'
import UiIcon from '@/components/ui/UiIcon.vue'
</script>

<style scoped>
.list { display: grid; border-top: 1px solid var(--line); }
.list li { display: grid; grid-template-columns: 2.75rem 1fr; gap: 1rem; padding: 1.4rem 0; border-bottom: 1px solid var(--line); }
.ico { width: 2.5rem; height: 2.5rem; color: var(--blue); }
.list h3 { font-size: 1.55rem; }
.list p { color: var(--muted); margin-top: .2rem; max-width: 48ch; }

@media (min-width: 800px) {
  .list { grid-template-columns: 1fr 1fr; column-gap: 4rem; }
  .list li:nth-child(5) { grid-column: 1 / -1; }
}
</style>
