<script setup lang="ts">
  const { placeholder } = defineProps<{ placeholder: string }>();
  const text = defineModel<string>();
</script>

<template>
  <textarea
    v-model="text"
    class="bg-neutral-50 hover:bg-neutral-100 border-1 border-neutral-300 rounded-md px-3 py-1 w-full min-w-0"
    :placeholder="placeholder"
  ></textarea>
</template>

<style lang="scss"></style>
