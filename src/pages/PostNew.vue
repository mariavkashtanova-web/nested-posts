<script setup lang="ts">
  import PostEditor from '@/components/PostEditor.vue';
  import { useStorePosts } from '@/stores/store-posts';

  const storePosts = useStorePosts();

  const { postId: parentPostId } = defineProps<{
    postId?: string;
  }>();
</script>

<template>
  <PostEditor
    :parent-post-id="parentPostId"
    @cancel="$router.push('/')"
    @save="
      post => {
        storePosts.addPost(post);
        $router.back();
      }
    "
  />
</template>

<style lang="scss"></style>
