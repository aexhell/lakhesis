<!-- components/LanguageSwitcher.vue -->
<script setup lang="ts">
const { locale, locales, setLocale } = useI18n()

const codes = computed(() =>
  locales.value.map(l => (typeof l === 'string' ? l : l.code)),
)

const index = computed(() => Math.max(0, codes.value.indexOf(locale.value)))
const other = computed(() => codes.value.find(c => c !== locale.value))
</script>

<template>
  <button
    type="button"
    role="switch"
    :aria-checked="index === 1"
    :aria-label="`Language: ${locale.toUpperCase()}. Switch to ${other?.toUpperCase()}`"
    class="relative inline-grid cursor-pointer select-none grid-flow-col auto-cols-fr items-center text-xs px-2 py-1 bg-black/50 border border-solid border-main/50 rounded-md backdrop-blur-sm"
    @click="other && setLocale(other)"
  >
    <span
      class="relative z-10 text-center font-medium transition-colors duration-200 text-white"
    >{{ locale.toUpperCase() }}</span>
  </button>
</template>