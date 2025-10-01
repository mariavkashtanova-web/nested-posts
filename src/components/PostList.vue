<script setup lang="ts">
  import { useStorePosts } from '@/stores/store-posts';
  import PostListItem from './PostListItem.vue';
  import TransitionHeight from './Transitions/TransitionHeight.vue';

  const { postIds, isCollapsed } = defineProps<{
    postIds: Set<string>;
    isCollapsed?: boolean;
  }>();

  const { rootPostIds, usePosts } = useStorePosts();
  const currentPosts = usePosts(() => postIds ?? rootPostIds);
</script>

<template>
  <TransitionHeight v-if="currentPosts.length">
    <ul v-if="!isCollapsed">
      <PostListItem
        v-for="post in currentPosts"
        :key="post.id"
        class="mx-10"
        :post="post"
      />
    </ul>
  </TransitionHeight>
</template>

<style lang="scss"></style>
