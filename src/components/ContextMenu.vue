<script setup lang="ts">
  import { createId } from '@/utils/create-id';
  import { useTemplateRef } from 'vue';
  import VPopover from './VPopover.vue';

  export type ContextMenuOption = {
    text: string;
    action: () => void;
  };
  const { options } = defineProps<{
    options: ContextMenuOption[];
  }>();

  const anchorName = '--' + createId();

  const cmpVPopover = useTemplateRef('pop');
</script>

<template>
  <VPopover ref="pop">
    <template #content>
      <ul
        class="shadow-md bg-[#fdfdfdfd] px-1.5"
        :style="{
          position: 'fixed',
          'position-anchor': anchorName,
          top: `anchor(${anchorName} bottom)`,
          left: `anchor(${anchorName} right)`,
          'position-try-fallbacks': 'flip-block',
        }"
      >
        <li
          v-for="option in options"
          :key="option.text"
          class="select-none hover:bg-neutral-100"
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
      <div>
        <slot
          :show
          :anchor-name="anchorName"
        ></slot>
      </div>
    </template>
  </VPopover>
</template>

<style lang="scss"></style>
