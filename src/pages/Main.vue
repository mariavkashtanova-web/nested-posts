<script setup lang="ts">
  import ComponentForTesting from '@/components/ComponentForTesting.vue';
  import PostList from '@/components/PostList.vue';
  import VButton from '@/components/VButton.vue';
  import { useStorePosts } from '@/stores/store-posts';

  const { rootPostIds } = useStorePosts();
</script>

<template>
  <div>
    <PostList :post-ids="rootPostIds" />
    <VButton
      class="sticky bottom-5 mt-2.5"
      @click="$router.push('/new')"
      >Добавить новый пост</VButton
    >
  </div>
  <ComponentForTesting />
</template>

<style lang="scss"></style>
