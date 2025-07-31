<script setup lang="ts">
  const emit = defineEmits<{ goHome: [] }>();
</script>

<template>
  <header class="flex flex-col justify-center h-10 bg-amber-50 px-10">
    <h1 @click="emit('goHome')">Super Awesome Posts</h1>
  </header>
</template>

<style lang="scss"></style>
