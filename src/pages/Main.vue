<script setup lang="ts">
  import PostList from '@/components/PostList.vue';
  import VButton from '@/components/VButton.vue';
  import { useStorePosts } from '@/stores/store-posts';

  const { rootPostIds } = useStorePosts();
</script>

<template>
  <div>
    <PostList :post-ids="rootPostIds" />
    <br />
    <VButton @click="$router.push('/new')">Добавить новый пост</VButton>
  </div>
</template>

<style lang="scss"></style>
