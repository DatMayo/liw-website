<!-- Imprint (/impressum) and privacy policy (/datenschutz); texts in src/data/legal.js. -->
<script setup>
import { computed } from 'vue';
import SiteBar from '../components/SiteBar.vue';
import SiteFooter from '../components/SiteFooter.vue';
import PageHero from '../components/PageHero.vue';
import { IMPRINT, PRIVACY, UPDATED } from '../data/legal.js';
import { lang } from '../lang.js';
import { usePageHead } from '../head.js';

const props = defineProps({ doc: { type: String, required: true } });
const imprint = props.doc === 'imprint';
const L = computed(() => (imprint ? IMPRINT : PRIVACY)[lang.value]);

usePageHead({
    path: imprint ? '/impressum' : '/datenschutz',
    title: computed(() => `${L.value.title} · Life In Wilderness`),
    description: imprint
        ? 'Impressum von Life In Wilderness: Anbieter und Kontakt. / Imprint of Life In Wilderness: provider and contact.'
        : 'Datenschutzerklärung von Life In Wilderness: Website, Spielserver, Panel und Voice-Chat. / Privacy policy of Life In Wilderness.',
    pageClass: 'page-legal',
});
</script>

<template>
  <SiteBar />
  <PageHero>
    <div class="eyebrow">Life In Wilderness</div>
    <h1>{{ L.title }}</h1>
    <p class="lede">{{ L.lede }}</p>
  </PageHero>
  <main class="legal-page">
    <p v-if="!imprint" class="legal-updated">{{ L.updated }}: {{ UPDATED[lang] }}</p>
    <section v-for="s in L.sections" :id="s.id" :key="s.id">
      <h2>{{ s.title }}</h2>
      <div v-html="s.html"></div>
    </section>
  </main>
  <SiteFooter />
</template>

<style>
:where(.page-legal) .legal-page { width: min(46rem, 100% - var(--gutter-l) - var(--gutter-r)); margin: 3rem auto 0; overflow-wrap: break-word; }
:where(.page-legal) .legal-page section { margin-top: 2.4rem; scroll-margin-top: 6rem; }
:where(.page-legal) .legal-page h2 { font-size: 1.7rem; margin-bottom: 0.6rem; }
:where(.page-legal) .legal-page p { margin: 0 0 0.9rem; }
:where(.page-legal) .legal-page ul { margin: 0 0 0.9rem; padding-left: 1.3rem; }
:where(.page-legal) .legal-page li { margin-bottom: 0.4rem; }
:where(.page-legal) .legal-page table { width: 100%; border-collapse: collapse; }
:where(.page-legal) .legal-page th, :where(.page-legal) .legal-page td { text-align: left; vertical-align: top; padding: 0.5rem 1rem 0.5rem 0; border-bottom: 1px solid var(--line); }
:where(.page-legal) .legal-page td:last-child { width: 42%; padding-right: 0; }
:where(.page-legal) .legal-updated { color: var(--muted); }
:where(.page-legal) .legal-page .legal-note { border-left: 3px solid var(--brass); padding-left: 1rem; }
</style>
