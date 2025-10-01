<script setup lang="ts">
  import { Post } from '@/models/post';
  import { shallowRef } from 'vue';
  import PostList from './PostList.vue';

  const { post } = defineProps<{
    post: Post;
  }>();

  const listExpanded = shallowRef(false);
</script>

<template>
  <li class="relative">
    <div
      class="px-4 py-1.5"
      :class="{
        'before:block before:absolute before:size-5 before:top-2 before:-left-5  before:bg-[url(/caret.svg)] before:transition before:duration-500 before:ease-linear':
          post.childPostIds.size,
        'before:rotate-[0.25turn] ': listExpanded,
        'before:opacity-30': false,
      }"
      @click.self="listExpanded = !listExpanded"
    >
      <div
        :class="{ 'opacity-30': post.isRead }"
        @click="$router.push(`/${post.id}`)"
      >
        {{ post.name }}
      </div>
    </div>
    <PostList
      v-if="post.childPostIds.size"
      :post-ids="post.childPostIds"
      :is-collapsed="!listExpanded"
    />
  </li>
</template>

<style lang="scss"></style>
