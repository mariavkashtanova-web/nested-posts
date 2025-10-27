<script setup lang="ts">
  import type { ContextMenuOption } from '@/components/ContextMenu.vue';
  import ContextMenu from '@/components/ContextMenu.vue';
  import VPopover from '@/components/VPopover.vue';
  import { reactive } from 'vue';
  const description: ContextMenuOption = reactive({
    text: 'a',
    action: function () {
      this.text += 'a';
    },
  });
</script>

<template>
  <VPopover>
    <template #content>Поповер</template>
    <template #switcher="{ show }">
      <button @click="show">Включись</button>
    </template>
  </VPopover>

  <ContextMenu
    v-slot="{ show }"
    :options="[description, description, description, description]"
  >
    <p
      @contextmenu.prevent
      @contextmenu="show"
    >
      Some text
    </p>
  </ContextMenu>
</template>

<style lang="scss"></style>
