<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { SITE } from '../lib/site';

type Theme = 'light' | 'dark';

const theme = ref<Theme>('light');
const ready = ref(false);

const nextTheme = computed<Theme>(() => (theme.value === 'dark' ? 'light' : 'dark'));
const label = computed(() =>
  ready.value ? `Switch to ${nextTheme.value} theme` : 'Switch color theme',
);

function syncTheme(next: Theme) {
  theme.value = next;
  const root = document.documentElement;
  root.dataset.theme = next;
  try {
    localStorage.setItem(SITE.themeStorageKey, next);
  } catch {
    /* Storage can be blocked (private mode, embedded webviews): theme still applies. */
  }
  const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (meta) meta.content = next === 'dark' ? '#0f1513' : '#f6faf7';
  window.dispatchEvent(new CustomEvent('codexschool:themechange', { detail: next }));
}

function toggleTheme() {
  syncTheme(nextTheme.value);
}

onMounted(() => {
  theme.value = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
  ready.value = true;
});
</script>

<template>
  <button
    type="button"
    class="theme-toggle"
    :aria-label="label"
    :title="label"
    @click="toggleTheme"
  >
    <span class="theme-toggle__icons" aria-hidden="true">
      <!-- Sun: shown in dark mode, offers a switch to light. -->
      <svg
        class="theme-toggle__icon theme-toggle__icon--sun"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.9"
        stroke-linecap="round"
        stroke-linejoin="round"
        focusable="false"
      >
        <circle cx="12" cy="12" r="4.1" />
        <path d="M12 2.4v2.3M12 19.3v2.3M4.6 4.6 6.2 6.2M17.8 17.8l1.6 1.6M2.4 12h2.3M19.3 12h2.3M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6" />
      </svg>
      <!-- Moon: shown in light mode, offers a switch to dark. -->
      <svg
        class="theme-toggle__icon theme-toggle__icon--moon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.9"
        stroke-linecap="round"
        stroke-linejoin="round"
        focusable="false"
      >
        <path d="M20.2 14.2A8.3 8.3 0 0 1 9.8 3.8a.6.6 0 0 0-.8-.7 9.5 9.5 0 1 0 11.9 11.9.6.6 0 0 0-.7-.8Z" />
      </svg>
    </span>
  </button>
</template>

<style scoped>
.theme-toggle {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  flex: none;
  padding: 0;
  border: 1px solid var(--md-sys-color-outline-variant);
  border-radius: 9999px;
  background: var(--md-sys-color-surface-container-low);
  color: var(--md-sys-color-on-surface);
  overflow: hidden;
  transition:
    background-color 0.22s var(--cs-ease),
    border-color 0.22s var(--cs-ease),
    color 0.22s var(--cs-ease),
    transform 0.22s var(--cs-ease);
}

.theme-toggle:hover {
  background: var(--md-sys-color-surface-container-high);
  border-color: var(--md-sys-color-outline);
}

.theme-toggle:active {
  transform: scale(0.94);
}

.theme-toggle__icons {
  position: relative;
  display: block;
  width: 22px;
  height: 22px;
}

.theme-toggle__icon {
  position: absolute;
  inset: 0;
  width: 22px;
  height: 22px;
  transition:
    opacity 0.25s var(--cs-ease),
    transform 0.35s var(--cs-ease);
}

/* Before hydration the default is light, so the moon is the primary icon. */
.theme-toggle__icon--sun {
  opacity: 0;
  transform: rotate(-70deg) scale(0.5);
}

.theme-toggle__icon--moon {
  opacity: 1;
  transform: rotate(0) scale(1);
}

:global(html[data-theme="dark"]) .theme-toggle__icon--sun {
  opacity: 1;
  transform: rotate(0) scale(1);
}

:global(html[data-theme="dark"]) .theme-toggle__icon--moon {
  opacity: 0;
  transform: rotate(70deg) scale(0.5);
}
</style>
