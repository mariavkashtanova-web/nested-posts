<script setup lang="ts">
  import PostDisplay from '@/components/PostDisplay.vue';
  import type { Post } from '@/models/post';
  import { useStorePosts } from '@/stores/store-posts';
  import { ref, watchEffect } from 'vue';

  const { getPost, deletePost } = useStorePosts();

  const { postId } = defineProps<{
    postId: string;
  }>();

  const post = ref<null | Post>(null);

  watchEffect(async () => (post.value = await getPost(postId)));

  const { notifyAboutChangingUnreadChildrenCount } = useStorePosts();

  function markRead(post: Post) {
    notifyAboutChangingUnreadChildrenCount('decrease', post);
    post.isRead = true;
  }
</script>

<template>
  <PostDisplay
    v-if="post"
    :post="post"
    @delete="
      deletePost(post);
      $router.push('/');
    "
    @edit="$router.push(`/${post.id}/edit`)"
    @add-child="$router.push(`/${post.id}/new`)"
    @mark-read="markRead(post)"
  />
</template>

<style lang="scss"></style>
