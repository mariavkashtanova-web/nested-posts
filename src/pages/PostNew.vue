<script setup lang="ts">
  import PostEditor from '@/components/PostEditor.vue';
  import type { Post } from '@/models/post';
  import { useStorePosts } from '@/stores/store-posts';
  import { ref, watchEffect } from 'vue';

  const storePosts = useStorePosts();

  const { postId: parentId } = defineProps<{
    postId?: string;
  }>();
  const parentPost = ref<undefined | Post>(undefined);

  watchEffect(async () => {
    if (parentId) parentPost.value = await storePosts.getPost(parentId);
  });
</script>

<template>
  <PostEditor
    @cancel="$router.push('/')"
    @save="
      post => {
        storePosts.addPost(post, parentPost?.childPostIds);
        $router.back();
      }
    "
  />
  <!-- TODO: как вызвать $router.back вне тела коллбэка? -->
</template>

<style lang="scss"></style>
