<script setup lang="ts">
  // function toggle(id: string){useTemplateRef('popover').value.togglePopover()}

  const emit = defineEmits<{
    delete: [];
    addChild: [];
    markUnread: [];
  }>();
</script>

<template>
  <div
    ref="popover"
    popover
  >
    <div class="flex flex-col">
      <div @click="emit('addChild')">Добавить дочерний пост</div>
      <div @click="emit('markUnread')">Отметить непрочитанным</div>
      <div @click="emit('delete')">Удалить</div>
    </div>
  </div>
  <slot></slot>
</template>

<style lang="scss"></style>
