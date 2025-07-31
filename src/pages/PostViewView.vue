<script setup lang="ts">
  import PostDisplay from '@/components/PostDisplay.vue';
  import type { Post } from '@/models/post';
  import { useStorePosts } from '@/stores/store-posts';
  import { ref, watchEffect } from 'vue';

  const { getPost } = useStorePosts();

  const { postId } = defineProps<{
    postId: string;
  }>();

  const post = ref<null | Post>(null);

  watchEffect(async () => (post.value = await getPost(postId)));
</script>

<template>
  <PostDisplay
    v-if="post"
    :post="post"
  />
</template>

<style lang="scss"></style>
