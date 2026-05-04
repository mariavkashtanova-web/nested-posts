<script setup lang="ts">
  import { useTemplateRef } from 'vue';

  const popoverElement = useTemplateRef('pop');

  const show = () => popoverElement.value?.showPopover();
  const hide = () => popoverElement.value?.hidePopover();
  const toggle = () => popoverElement.value?.togglePopover();
  defineExpose({ show, hide, toggle });
</script>

<template>
  <slot
    name="switcher"
    :show="show"
  ></slot>
  <div
    ref="pop"
    popover="auto"
  >
    <slot name="content"></slot>
  </div>
</template>

<style lang="scss"></style>
