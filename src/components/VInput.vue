<script setup lang="ts">
  const text = defineModel<string>();
  const { placeholder } = defineProps<{ placeholder: string }>();
</script>

<template>
  <input
    v-model="text"
    class="bg-neutral-50 hover:bg-neutral-100 border-1 border-neutral-300 rounded-md px-3 py-1 w-full"
    size="1"
    :placeholder="placeholder"
  />
</template>

<style lang="scss"></style>
