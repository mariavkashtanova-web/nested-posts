<script setup lang="ts">
  import type { Post } from '@/models/post';
  import { watch } from 'vue';
  import PostList from './PostList.vue';
  import VButton from './VButton.vue';

  const { post } = defineProps<{ post: Post }>();
  const emit = defineEmits<{
    edit: [post: Post];
    'add-child': [post: Post];
    delete: [post: Post];
    'mark-read': [];
  }>();

  watch(
    () => post,
    () => emit('mark-read'),
    { immediate: true },
  );
</script>

<template>
  <h1>{{ post.name }}</h1>
  <br />
  <p>{{ post.text }}</p>
  <div v-if="post.childPostIds.size">
    <h4>Подробнее об этом:</h4>
    <PostList :post-ids="post.childPostIds"></PostList>
  </div>
  <br />
  <VButton @click="emit('delete', post)">Удалить</VButton>
  <VButton @click="emit('edit', post)">Редактировать</VButton>
  <VButton @click="emit('add-child', post)"> Добавить дочерний пост </VButton>
</template>

<style lang="scss"></style>
