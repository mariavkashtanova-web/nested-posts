<script setup lang="ts">
  import { Post } from '@/models/post';
  import { computed, shallowRef } from 'vue';
  import type { ContextMenuOption } from './ContextMenu.vue';
  import ContextMenu from './ContextMenu.vue';
  import PostList from './PostList.vue';

  const { post } = defineProps<{
    post: Post;
  }>();

  const emit = defineEmits<{
    delete: [];
    addChild: [];
    isReadToggle: [];
  }>();

  const listExpanded = shallowRef(false);

  const contextMenuButtons = computed<ContextMenuOption[]>(() => [
    {
      text: 'Удалить',
      action: () => {
        emit('delete');
      },
    },
    {
      text: 'Добавить дочерний пост',
      action: () => {
        emit('addChild');
      },
    },
    {
      text: `Отметить ${post.isRead ? 'не' : ''}прочитанным`,
      action: () => {
        emit('isReadToggle');
      },
    },
  ]);
</script>

<template>
  <li class="relative">
    <ContextMenu
      v-slot="{ show }"
      :options="contextMenuButtons"
    >
      <div
        class="px-4 py-1.5"
        :class="{
          'before:block before:absolute before:size-5 before:top-2 before:-left-5  before:bg-[url(/caret.svg)] before:transition before:duration-500 before:ease-linear':
            post.childPostIds.size,
          'before:rotate-[0.25turn] ': listExpanded,
          'before:opacity-30': !post.unreadChildPostAmount,
        }"
        @click.self="listExpanded = !listExpanded"
        @contextmenu.prevent="show"
      >
        <div
          :class="{ 'opacity-30': post.isRead }"
          @click="$router.push(`/${post.id}`)"
        >
          {{ post.name }}
        </div>
      </div>
    </ContextMenu>
    <PostList
      v-if="post.childPostIds.size"
      :post-ids="post.childPostIds"
      :is-collapsed="!listExpanded"
    />
  </li>
</template>

<style lang="scss"></style>
