<template>
   <svg :class="props.class" viewBox="0 0 594 173" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M206 0H236L278 68L321 0H403V75H489V0H515V150H594V173H489V98H403V173H321L278 106L236 173H206L261 86L206 0Z" fill="currentColor" />
      <path d="M0.5 173H28L44 126.5L77.5 24.5L111.387 126.5L127 173H206V0H62L0.5 173Z" fill="currentColor" />
      <path d="M104.244 105L111.387 126.5H44L51.0613 105H104.244Z" fill="currentColor" />
   </svg>
</template>

<script setup>
const props = defineProps({
   class: {
      type: String,
      default: ''
   }
});
</script>