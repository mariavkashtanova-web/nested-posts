<script setup lang="ts">
  const currentYear = new Date().getFullYear();
  const footerText =
    '(c) ' +
    (currentYear !== 2025 ? currentYear + '-' : '') +
    '2025, Maria Inc.';
</script>

<template>
  <footer class="flex flex-col justify-center items-center h-10 bg-amber-50">
    <p class="mx-10">{{ footerText }}</p>
  </footer>
</template>

<style lang="scss"></style>
