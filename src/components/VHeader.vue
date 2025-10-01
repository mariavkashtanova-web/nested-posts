<script setup lang="ts">
  const emit = defineEmits<{ goHome: [] }>();
</script>

<template>
  <header
    class="cursor-pointer select-none flex flex-col justify-center min-h-10 bg-neutral-200 px-10 py-2.5"
  >
    <h1 @click="emit('goHome')">Super Awesome Posts</h1>
  </header>
</template>

<style lang="scss"></style>
