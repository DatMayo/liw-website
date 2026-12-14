<!-- The floating bar of every page: mark, navigation with dropdowns (one menu on small screens), language switch, Discord. -->
<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue';
import SiteLink from './SiteLink.vue';
import { DISCORD_URL, SITE_TEXT } from '../site.js';
import { lang, setLang } from '../lang.js';

const props = defineProps({
    home: { type: Boolean, default: false },     // on the start page the links are plain anchors
    current: { type: String, default: '' },      // 'keys' | 'handbook' | 'scenes' | 'status': marked as the current page
    fixedLang: { type: String, default: '' },    // pages that exist once per language (trailer docs)
    langLinks: { type: Object, default: null },  // { de: '/…', en: '/…' }: language switch as links
});

const l = computed(() => props.fixedLang || lang.value);
const s = computed(() => SITE_TEXT[l.value] || SITE_TEXT.de);

// Two groups with a dropdown and the handbook as a direct link. id: section of the start page, to: a page.
const NAV = [
    { key: 'nav_game', items: [
        { key: 'nav_about', id: 'spiel' }, { key: 'nav_species', id: 'arten' },
        { key: 'nav_scenes', to: '/kulissen', page: 'scenes' }, { key: 'nav_dev', id: 'entwicklung' },
    ] },
    { key: 'nav_play', items: [
        { key: 'nav_join', id: 'einstieg' }, { key: 'nav_rules', id: 'regeln' }, { key: 'nav_keys', to: '/tasten', page: 'keys' },
        { key: 'nav_faq', id: 'faq' }, { key: 'nav_status', to: '/status', page: 'status' },
    ] },
    { key: 'nav_handbook', to: '/handbuch', page: 'handbook' },
];
function target(item) {
    if (item.id) return props.home ? { href: `#${item.id}` } : { to: `/#${item.id}` };
    return { to: item.to, 'aria-current': props.current === item.page ? 'page' : null };
}

const navEl = ref(null);
const open = ref(false);       // the whole menu on small screens
const group = ref('');         // the open dropdown
let pinned = false;            // opened by a click or key: stays open when the mouse leaves
const scrolled = ref(false);
const toggle = () => { open.value = !open.value; };
const closeGroup = () => { group.value = ''; pinned = false; };
const close = () => { open.value = false; closeGroup(); };
function toggleGroup(key) {
    if (group.value === key && pinned) return closeGroup();
    group.value = key;
    pinned = true;
}
function hover(ev, key) {
    if (ev.pointerType !== 'mouse' || (!key && pinned) || key === group.value) return;
    group.value = key;
    pinned = false;
}
const onFocusOut = (ev) => { if (ev.relatedTarget && !ev.currentTarget.contains(ev.relatedTarget)) closeGroup(); };
const onPointerDown = (ev) => { if (!navEl.value?.contains(ev.target)) closeGroup(); };
function onKey(ev) {
    if (ev.key !== 'Escape') return;
    if (group.value) navEl.value?.querySelector('.nav-group.open .nav-top')?.focus();
    close();
}
const onScroll = () => { scrolled.value = window.scrollY > 40; };

onMounted(() => {
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
});
onUnmounted(() => {
    document.removeEventListener('keydown', onKey);
    document.removeEventListener('pointerdown', onPointerDown);
    window.removeEventListener('scroll', onScroll);
});
</script>

<template>
  <header id="bar" class="bar" :class="{ open, scrolled }">
    <a v-if="home" class="mark" href="#top"><img src="/brand/mark.svg" alt="" width="40" height="40">Life In Wilderness</a>
    <SiteLink v-else class="mark" to="/"><img src="/brand/mark.svg" alt="" width="40" height="40">Life In Wilderness</SiteLink>
    <button type="button" class="menu" :aria-expanded="String(open)" aria-controls="nav" @click="toggle">{{ s.nav_menu }}</button>
    <nav id="nav" ref="navEl">
      <template v-for="g in NAV" :key="g.key">
        <div v-if="g.items" class="nav-group" :class="{ open: group === g.key }"
          @pointerenter="hover($event, g.key)" @pointerleave="hover($event, '')" @focusout="onFocusOut">
          <button type="button" class="nav-top" :aria-expanded="String(group === g.key)" :aria-controls="`nav-${g.key}`"
            :data-current="g.items.some((i) => i.page && i.page === current) || null" @click="toggleGroup(g.key)">{{ s[g.key] }}</button>
          <ul :id="`nav-${g.key}`">
            <li v-for="i in g.items" :key="i.key"><component :is="i.id && home ? 'a' : SiteLink" v-bind="target(i)" @click="close">{{ s[i.key] }}</component></li>
          </ul>
        </div>
        <SiteLink v-else class="nav-top" v-bind="target(g)" @click="close">{{ s[g.key] }}</SiteLink>
      </template>
    </nav>
    <div v-if="langLinks" class="lang" role="group" aria-label="Sprache / Language">
      <SiteLink :to="langLinks.de" lang="de" :aria-current="l === 'de' ? 'page' : null">DE</SiteLink>
      <SiteLink :to="langLinks.en" lang="en" :aria-current="l === 'en' ? 'page' : null">EN</SiteLink>
    </div>
    <div v-else class="lang" role="group" aria-label="Sprache / Language">
      <button id="lang-de" type="button" data-lang="de" :aria-pressed="String(l === 'de')" @click="setLang('de')">DE</button>
      <button id="lang-en" type="button" data-lang="en" :aria-pressed="String(l === 'en')" @click="setLang('en')">EN</button>
    </div>
    <a class="discord" :href="DISCORD_URL" target="_blank" rel="noopener">Discord</a>
  </header>
</template>
