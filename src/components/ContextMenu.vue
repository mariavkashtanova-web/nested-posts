<script setup lang="ts">
  import { useTemplateRef } from 'vue';
  import VPopover from './VPopover.vue';

  export type ContextMenuOption = {
    text: string;
    action: () => void;
  };
  const { options } = defineProps<{
    options: ContextMenuOption[];
  }>();

  const cmpVPopover = useTemplateRef('pop');
</script>

<template>
  <VPopover ref="pop">
    <template #content>
      <ul>
        <li
          v-for="option in options"
          :key="option.text"
          class="select-none"
          @click="
            option.action();
            cmpVPopover?.hide();
          "
        >
          {{ option.text }}
        </li>
      </ul>
    </template>
    <template #switcher="{ show }">
      <slot :show></slot>
    </template>
  </VPopover>
</template>

<style lang="scss"></style>
