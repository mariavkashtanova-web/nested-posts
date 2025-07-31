<script setup lang="ts">
  import { useStorePosts } from '@/stores/store-posts';
  import PostListItem from './PostListItem.vue';

  const { postIds } = defineProps<{
    postIds: Set<string>;
  }>();

  const { rootPostIds, usePosts } = useStorePosts();
  const currentPosts = usePosts(postIds ?? rootPostIds);
</script>

<template>
  <ul class="space-y-3">
    <PostListItem
      v-for="post in currentPosts"
      :key="post.id"
      class="mx-10"
      :post="post"
    />
  </ul>
</template>
<style lang="scss"></style>
