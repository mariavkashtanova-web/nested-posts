<script setup lang="ts">
  import PostMenu from './PostMenu.vue';
</script>

<template>
  <button popovertarget="my-popover">Всплывашка!!!</button>
  <PostMenu
    id="my-popover"
    popover
  />
</template>

<style lang="scss"></style>
