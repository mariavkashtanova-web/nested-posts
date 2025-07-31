<script setup lang="ts">
  import PostEditor from '@/components/PostEditor.vue';
  import type { Post } from '@/models/post';
  import { useStorePosts } from '@/stores/store-posts';
  import { onMounted, ref } from 'vue';
  import { useRoute } from 'vue-router';

  const { getPost, addPost } = useStorePosts();
  const editedPost = ref<undefined | Post>(undefined);
  onMounted(
    async () =>
      (editedPost.value = await getPost(useRoute().params.postId as string)),
  );

  function save(post: Post) {
    addPost(post);
  }
</script>

<template>
  <PostEditor
    v-model="editedPost"
    @cancel="$router.push('/')"
    @save="
      post => {
        save(post);
        $router.back();
      }
    "
  />
</template>

<style lang="scss"></style>
