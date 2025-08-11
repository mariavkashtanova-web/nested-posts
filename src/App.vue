<script setup lang="ts">
  import VFooter from './components/VFooter.vue';
  import VHeader from './components/VHeader.vue';
</script>

<template>
  <div class="flex flex-col min-h-screen">
    <VHeader @go-home="$router.push('/')" />
    <div class="max-w-200 w-[calc(100%-80px)] my-10 mx-auto grow">
      <RouterView />
    </div>
    <VFooter />
  </div>
</template>

<style lang="scss"></style>
