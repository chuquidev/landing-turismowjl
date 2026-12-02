<template>
  <section class="section" aria-labelledby="servicios-title">
    <div class="container">
      <header class="head">
        <p class="eyebrow">Nuestros servicios</p>
        <h2 id="servicios-title">Viaja o envía con Turismo WJL</h2>
      </header>

      <article v-for="(s, i) in services" :id="s.id" :key="s.id" class="svc" :class="{ rev: i % 2 === 1 }">
        <div class="svc-media">
          <img :src="s.img" :alt="s.alt" :style="{ aspectRatio: s.ratio }" width="800" height="600" loading="lazy" decoding="async" />
        </div>

        <div class="svc-body">
          <h3>{{ s.name }}</h3>
          <p class="svc-text">{{ s.text }}</p>

          <dl class="facts">
            <div v-for="f in s.facts" :key="f.label">
              <dt>{{ f.label }}</dt>
              <dd>{{ f.value }}</dd>
            </div>
          </dl>

          <div class="svc-cta">
            <a :href="s.cta.href" class="btn btn-wa" target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon /> {{ s.cta.label }}
            </a>
            <a :href="s.more.href" class="btn btn-outline">{{ s.more.label }}</a>
          </div>
        </div>
      </article>

      <aside :id="giros.id" class="more" aria-labelledby="giros-title">
        <div>
          <p class="eyebrow">También atendemos</p>
          <h3 id="giros-title">{{ giros.name }}</h3>
          <p class="svc-text">{{ giros.text }}</p>
        </div>
        <a :href="giros.cta.href" class="btn btn-outline" target="_blank" rel="noopener noreferrer">{{ giros.cta.label }}</a>
      </aside>
    </div>
  </section>
</template>

<script setup>
import { services, giros } from '@/data/content.js'
import WhatsAppIcon from '@/components/ui/WhatsAppIcon.vue'
</script>

<style scoped>
.svc { display: grid; gap: 1.5rem; padding-block: 2.25rem; border-top: 1px solid var(--line); }
.svc-media img { width: 100%; height: auto; object-fit: cover; object-position: 45% center; border-radius: var(--radius); background: var(--surface); }

.svc-text { color: var(--muted); margin-top: .85rem; max-width: 52ch; font-size: 1.125rem; }

.facts { margin-top: 1.5rem; border-top: 1px solid var(--line); }
.facts div { display: grid; gap: .1rem; padding: .75rem 0; border-bottom: 1px solid var(--line); }
.facts dt { font-size: .8125rem; font-weight: 600; letter-spacing: .1em; text-transform: uppercase; color: var(--accent); }
.facts dd { font-weight: 500; }

.svc-cta { display: flex; flex-wrap: wrap; gap: .75rem; margin-top: 1.75rem; }
.svc-cta .btn { flex: 1 1 100%; }

.more { display: grid; gap: 1.25rem; align-items: center; margin-top: 1rem; padding: 1.5rem; background: var(--surface); border-left: 5px solid var(--blue); border-radius: var(--radius); }
.more .svc-text { margin-top: .4rem; font-size: 1.0625rem; }
.more .eyebrow { margin-bottom: .25rem; }

@media (min-width: 600px) {
  .svc-cta .btn { flex: 0 0 auto; }
  .facts div { grid-template-columns: 9rem 1fr; gap: 1rem; }
}

@media (min-width: 900px) {
  .svc { grid-template-columns: 1fr 1fr; gap: 4rem; align-items: center; padding-block: 3.5rem; }
  .svc.rev .svc-media { order: 2; }
  .svc-media img { max-height: 560px; }
  .more { grid-template-columns: 1fr auto; gap: 2rem; padding: 2rem; }
}
</style>
