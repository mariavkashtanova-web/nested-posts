<script setup lang="ts">
  import { useTemplateRef } from 'vue';

  const popoverElement = useTemplateRef('pop');

  const show = () => popoverElement.value?.showPopover();
  const hide = () => popoverElement.value?.hidePopover();
  const toggle = () => popoverElement.value?.togglePopover();
  defineExpose({ show, hide, toggle });
</script>

<template>
  <div
    ref="pop"
    popover="auto"
  >
    <slot name="content"></slot>
  </div>
  <slot
    name="switcher"
    :show="show"
  ></slot>
</template>

<style lang="scss"></style>
